/*
* class name:L&entry/src/main/ets/utils/MsfsBridgeTransport&;
* Source code created from a .abc file.
*/
import { AXIS_AILERON } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { AXIS_BRAKE } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { AXIS_ELEVATOR } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { AXIS_RUDDER } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { AXIS_THROTTLE } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { emptyTelemetry } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import preferences from "@ohos:data.preferences";
import socket from "@ohos:net.socket";
import webSocket from "@ohos:net.webSocket";
let local_0_7 = function (p0, p1, p2) {
  if (typeof p0[p1] === "boolean") {
    p2 = p0[p1];
  }
  return p2;
};
let local_0_8 = function (p0, p1, p2) {
  if (typeof p0[p1] === "number") {
    p2 = p0[p1];
  }
  return p2;
};
let local_0_6 = function (p0, p1, p2) {
  if (typeof p0[p1] === "string") {
    p2 = p0[p1];
  }
  return p2;
};
let local_0_1 = "MsfsBridge";
let local_0_4 = "AppPreferences";
let local_0_5 = "msfsBridgeToken";
let local_0_2 = 1000;
let local_0_3 = 5000;
export class MsfsBridgeTransport {
  constructor(p0) {
    this.ws = null;
    this.udp = null;
    this.cfg = null;
    this.connected = false;
    this.authed = false;
    this.destroyed = false;
    this.token = "";
    this.reconnectDelay = 1000;
    this.lastRecv = 0;
    this.heartbeatTimer = -1;
    this.reconnectTimer = -1;
    this.telemetryCb = null;
    this.statusCb = null;
    this.landingCb = null;
    this.latest = emptyTelemetry();
    this.context = p0;
  }
  async connect(p0) {
    let v5;
    let local_1_0 = this;
    local_1_0.disconnect();
    local_1_0.destroyed = false;
    local_1_0.cfg = p0;
    local_1_0.token = await local_1_0.loadToken();
    try {
      v5 = p0.localPort > 0 ? p0.localPort : 9005;
      local_1_0.udp = socket.constructUDPSocketInstance();
      await local_1_0.udp.bind({
        "address": "0.0.0.0",
        "port": v5,
        "family": 1
      });
    } catch (catchAcc) {
      local_1_0.udp = null;
      console.error(local_0_1, "UDP bind failed: " + catchAcc.message);
    }
    local_1_0.openWs();
    local_1_0.heartbeatTimer = setInterval(function () {
      local_1_0.tick();
    }, local_0_2);
    return undefined;
  }
  disconnect() {
    this.destroyed = true;
    this.clearTimers();
    if (this.ws !== null) {
      try {
        this.ws.close(function (p0) {});
      } catch (catchAcc) {}
      this.ws = null;
    }
    if (this.udp !== null) {
      try {
        this.udp.close();
      } catch (catchAcc) {}
      this.udp = null;
    }
    this.connected = false;
    this.authed = false;
  }
  isConnected() {
    return this.connected;
  }
  openWs() {
    let local_1_0;
    let v2 /*webSocket*/;
    local_1_0 = this;
    if (local_1_0.destroyed || local_1_0.cfg === null) {
      return;
    }
    if (local_1_0.ws !== null) {
      try {
        local_1_0.ws.close(function (p0) {});
      } catch (catchAcc) {}
      local_1_0.ws = null;
    }
    try {
      v2 = webSocket.createWebSocket();
      local_1_0.ws = v2;
      v2.on("open", function (p0, p1) {
        if (p0) {
          local_1_0.scheduleReconnect();
          return;
        }
        local_1_0.sendAuth();
        return;
      });
      v2.on("message", function (p0, p1) {
        if (p0 || typeof p1 !== "string") {
          return;
        }
        local_1_0.onMessage(p1);
        return;
      });
      v2.on("close", function (p0, p1) {
        local_1_0.onClosed();
      });
      v2.on("error", function (p0) {
        console.error(local_0_1, "ws error: " + p0.message);
        local_1_0.onClosed();
      });
      v2.connect("ws://" + local_1_0.cfg.host + ":" + local_1_0.cfg.ctrlPort + "", function (p0, p1) {
        if (p0) {
          console.error(local_0_1, "ws connect failed: " + p0.message);
          local_1_0.scheduleReconnect();
        }
      });
    } catch (catchAcc) {
      console.error(local_0_1, "ws create failed: " + catchAcc.message);
      local_1_0.scheduleReconnect();
    }
    return;
  }
  onClosed() {
    this.connected = false;
    this.authed = false;
    this.emitStatus("连接已断开", false);
    this.scheduleReconnect();
  }
  scheduleReconnect() {
    let v0;
    let local_1_0 = this;
    if (local_1_0.destroyed) {
      return;
    }
    if (local_1_0.reconnectTimer === -1) {
      v0 = local_1_0.reconnectDelay;
      local_1_0.reconnectDelay = Math.min(local_1_0.reconnectDelay * 2, local_0_3);
      local_1_0.emitStatus("连接断开，" + Math.round(v0 / 1000) + "s 后重连…", false);
      local_1_0.reconnectTimer = setTimeout(function () {
        local_1_0.reconnectTimer = -1;
        local_1_0.openWs();
      }, v0);
    }
    return;
  }
  clearTimers() {
    if (this.heartbeatTimer !== -1) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = -1;
    }
    if (this.reconnectTimer !== -1) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = -1;
    }
  }
  tick() {
    if (this.destroyed) {
      return;
    }
    if (this.connected && this.lastRecv > 0 && Date.now() - this.lastRecv > 3000) {
      this.onClosed();
      return;
    }
    if (this.authed) {
      this.sendJson("{\"t\":\"ping\"}");
    }
    return;
  }
  sendAuth() {
    if (this.cfg === null) {
      return;
    }
    this.sendJson(JSON.stringify({
      "t": "auth",
      "code": this.cfg.pairingCode,
      "token": this.token
    }));
    return;
  }
  async saveToken(p0) {
    let v0;
    this.token = p0;
    try {
      v0 = await preferences.getPreferences(this.context, local_0_4);
      await v0.put(local_0_5, p0);
      await v0.flush();
    } catch (catchAcc) {}
    return undefined;
  }
  async loadToken() {
    try {
      return await (await preferences.getPreferences(this.context, local_0_4)).get(local_0_5, "");
    } catch (catchAcc) {
      return "";
    }
  }
  onMessage(p0) {
    let v1;
    let v0 = Date;
    this.lastRecv = Date.now();
    try {
      v0 = JSON.parse(p0);
    } catch (catchAcc) {
      return;
    }
    v1 = local_0_6(v0, "t", "");
    if (v1 !== "auth") {
      if (v1 === "state") {
        this.onState(v0);
      } else if (v1 === "event") {
        this.onEvent(v0);
      } else if (v1 === "pong") {
        // asm 323: stricteq "pong" with no body — heartbeat acknowledgement only
      }
    } else if (local_0_7(v0, "ok", false)) {
      v1 = local_0_6(v0, "token", "");
      if (v1 !== "" && v1 !== this.token) {
        this.saveToken(v1);
      }
      this.authed = true;
      this.connected = true;
      this.reconnectDelay = 1000;
      v0 = local_0_6(v0, "sim", "MSFS");
      v0 = "已连接（" + v0 + "）";
      this.emitStatus(v0, true);
    } else {
      this.authed = false;
      this.emitStatus("配对码或授权无效，请重新输入配对码", false);
    }
  }
  onState(p0) {
    let acc = {
      "valid": true,
      "lat": local_0_8(p0, "lat", this.latest.lat),
      "lon": local_0_8(p0, "lon", this.latest.lon),
      "altFt": local_0_8(p0, "altFt", this.latest.altFt),
      "aglFt": local_0_8(p0, "aglFt", this.latest.aglFt),
      "pitch": local_0_8(p0, "pitch", this.latest.pitch),
      "heading": local_0_8(p0, "hdg", this.latest.heading),
      "roll": local_0_8(p0, "bank", this.latest.roll),
      "ias": local_0_8(p0, "ias", this.latest.ias),
      "gs": local_0_8(p0, "gs", this.latest.gs),
      "vs": local_0_8(p0, "vs", this.latest.vs),
      "onGround": local_0_7(p0, "onGround", this.latest.onGround),
      "gear": local_0_8(p0, "gear", this.latest.gear),
      "flaps": local_0_8(p0, "flaps", this.latest.flaps),
      "n1": local_0_8(p0, "n1", this.latest.n1),
      "landingVs": local_0_8(p0, "landingVs", this.latest.landingVs),
      "landingGs": local_0_8(p0, "landingGs", this.latest.landingGs),
      "landingIas": local_0_8(p0, "landingIas", this.latest.landingIas),
      "landingPitch": local_0_8(p0, "landingPitch", this.latest.landingPitch),
      "landingRunway": local_0_6(p0, "landingRwy", this.latest.landingRunway)
    };
    this.latest = acc;
    if (this.telemetryCb !== null) {
      this.telemetryCb(acc);
    }
  }
  onEvent(p0) {
    let v0, v1, v2, v3, v4, v5;
    if (local_0_6(p0, "name", "") === "landed") {
      v0 = 0;
      v2 = this.latest.vs;
      v3 = this.latest.ias;
      v4 = this.latest.pitch;
      v5 = "";
      if (p0.data !== null && p0.data !== undefined) {
        v2 = local_0_8(p0.data, "vs", this.latest.vs);
        v0 = local_0_8(p0.data, "gs", 0);
        v3 = local_0_8(p0.data, "ias", this.latest.ias);
        v4 = local_0_8(p0.data, "pitch", this.latest.pitch);
        v5 = local_0_6(p0.data, "rwy", "");
      }
      v1 = {
        "vs": v2,
        "gs": v0,
        "ias": v3,
        "pitch": v4,
        "runway": v5
      };
      this.latest.landingVs = v1.vs;
      this.latest.landingGs = v1.gs;
      this.latest.landingIas = v1.ias;
      this.latest.landingPitch = v1.pitch;
      this.latest.landingRunway = v1.runway;
      if (this.telemetryCb !== null) {
        this.telemetryCb(this.latest);
      }
      if (this.landingCb !== null) {
        this.landingCb(v1);
      }
    }
    return;
  }
  sendJson(p0) {
    if (this.ws === null) {
      return;
    }
    try {
      this.ws.send(p0, function (p0, p1) {
        if (p0) {
          console.error(local_0_1, "ws send failed: " + p0.message);
        }
      });
    } catch (catchAcc) {
      console.error(local_0_1, "ws send exception: " + catchAcc.message);
    }
    return;
  }
  sendCommand(p0, p1) {
    if (!this.authed) {
      return;
    }
    p1 = p1 ?? 0;
    this.sendJson(JSON.stringify({
      "t": "cmd",
      "id": p0,
      "v": p1
    }));
    return;
  }
  sendVar(p0, p1) {
    if (!this.authed) {
      return;
    }
    this.sendJson(JSON.stringify({
      "t": "var",
      "id": p0,
      "v": p1
    }));
    return;
  }
  sendAxis(p0) {
    let v0, v1, v2;
    if (!this.authed || this.udp === null || this.cfg === null) {
      return;
    }
    v0 = 0;
    v1 = new ArrayBuffer(20);
    v2 = new DataView(v1);
    v2.setFloat32(0, p0[AXIS_AILERON] ?? 0, true);
    v2.setFloat32(4, p0[AXIS_ELEVATOR] ?? 0, true);
    v2.setFloat32(8, p0[AXIS_RUDDER] ?? 0, true);
    v2.setFloat32(12, p0[AXIS_THROTTLE] ?? 0, true);
    if (p0[AXIS_BRAKE] !== null && p0[AXIS_BRAKE] !== undefined) {
      v0 = p0[AXIS_BRAKE];
    }
    v2.setFloat32(16, v0, true);
    this.udp.send({
      "data": v1,
      "address": {
        "address": this.cfg.host,
        "port": this.cfg.axisPort,
        "family": 1
      }
    }).catch(function (p0) {
      console.error(local_0_1, "udp axis send failed: " + p0.message);
    });
    return;
  }
  onTelemetry(p0) {
    this.telemetryCb = p0;
  }
  onStatus(p0) {
    this.statusCb = p0;
  }
  onLanding(p0) {
    this.landingCb = p0;
  }
  emitStatus(p0, p1) {
    if (this.statusCb !== null) {
      this.statusCb(p0, p1);
    }
  }
}
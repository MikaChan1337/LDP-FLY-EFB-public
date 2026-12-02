/*
* class name:L&entry/src/main/ets/utils/XpTransport&;
* Source code created from a .abc file.
*/
import { AXIS_AILERON } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { AXIS_BRAKE } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { AXIS_ELEVATOR } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { AXIS_RUDDER } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { AXIS_THROTTLE } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { SimCmd } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { emptyTelemetry } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import socket from "@ohos:net.socket";
let local_0_0, local_0_1, local_0_2;
local_0_2 = function (p0) {
  let v0, v1 /*view*/, acc;
  let local_1_0, local_1_1;
  acc = {
    "longitude": 0,
    "latitude": 0,
    "elevation": 0,
    "agl": 0,
    "pitch": 0,
    "heading": 0,
    "roll": 0,
    "speedEast": 0,
    "speedUp": 0,
    "speedSouth": 0,
    "rollRate": 0,
    "pitchRate": 0,
    "yawRate": 0,
    "isValid": false
  };
  v0 = acc;
  if (p0.byteLength < local_0_0) {
    return acc;
  }
  local_1_0 = new DataView(p0);
  if (local_1_0.getUint8(0) !== 82 || local_1_0.getUint8(1) !== 80 || local_1_0.getUint8(2) !== 79 || local_1_0.getUint8(3) !== 83) {
    return v0;
  }
  local_1_1 = 5;
  v0 = function () {
    let v0 /*view*/ = local_1_0.getFloat64(local_1_1 /*offset*/, true);
    local_1_1 += 8;
    return v0;
  };
  v1 = function () {
    let v0 /*view*/ = local_1_0.getFloat32(local_1_1 /*offset*/, true);
    local_1_1 += 4;
    return v0;
  };
  return {
    "longitude": v0(),
    "latitude": v0(),
    "elevation": v0(),
    "agl": v1(),
    "pitch": v1(),
    "heading": v1(),
    "roll": v1(),
    "speedEast": v1(),
    "speedUp": v1(),
    "speedSouth": v1(),
    "rollRate": v1(),
    "pitchRate": v1(),
    "yawRate": v1(),
    "isValid": true
  };
};
local_0_1 = function (p0) {
  let v2;
  let v1 = 0;
  for (v2 = new Uint8Array(p0.length); v1 < p0.length; v1 += 1) {
    v2[v1] = p0.charCodeAt(v1) & 127;
  }
  return v2;
};
local_0_0 = 5 + (8 * 3 + 4 * 10);
export class XpTransport {
  constructor() {
    this.udp = null;
    this.host = "192.168.1.100";
    this.ctrlPort = 49000;
    this.connected = false;
    this.destroyed = false;
    this.rposTimer = -1;
    this.telemetryCb = null;
    this.statusCb = null;
    this.landingCb = null;
    this.latest = emptyTelemetry();
    this.prevOnGround = false;
  }
  async connect(p0) {
    let v3;
    let local_1_0 = this;
    local_1_0.disconnect();
    local_1_0.destroyed = false;
    local_1_0.host = p0.host;
    local_1_0.ctrlPort = p0.ctrlPort;
    v3 = p0.localPort > 0 ? p0.localPort : 49001;
    try {
      local_1_0.udp = socket.constructUDPSocketInstance();
      await local_1_0.udp.bind({
        "address": "0.0.0.0",
        "port": v3,
        "family": 1
      });
      local_1_0.connected = true;
      local_1_0.emitStatus("已绑定端口 " + v3, true);
      local_1_0.udp.on("message", function (p0) {
        local_1_0.onRpos(p0.message);
      });
      local_1_0.sendRposRequest();
      local_1_0.rposTimer = setInterval(function () {
        local_1_0.sendRposRequest();
      }, 3000);
    } catch (catchAcc) {
      local_1_0.connected = false;
      local_1_0.emitStatus("X-Plane 连接失败: " + catchAcc.message, false);
    }
    return undefined;
  }
  disconnect() {
    this.destroyed = true;
    if (this.rposTimer !== -1) {
      clearInterval(this.rposTimer);
      this.rposTimer = -1;
    }
    if (this.udp !== null) {
      try {
        this.udp.close();
      } catch (catchAcc) {}
      this.udp = null;
    }
    this.connected = false;
    this.prevOnGround = false;
  }
  isConnected() {
    return this.connected;
  }
  sendRposRequest() {
    let v2, v3, v4;
    if (this.udp === null) {
      return;
    }
    if (!this.connected) {
      return;
    }
    v2 = local_0_1("20");
    v3 = new Uint8Array(5 + v2.length + 1);
    v3[0] = 82;
    v3[1] = 80;
    v3[2] = 79;
    v3[3] = 83;
    v3[4] = 0;
    for (v4 = 0; v4 < v2.length; v4 += 1) {
      v3[5 + v4] = v2[v4];
    }
    v3[5 + v2.length] = 0;
    this.rawSend(v3.buffer);
    return;
  }
  rawSend(p0) {
    let v0;
    if (this.udp === null) {
      return;
    }
    v0 = this.udp.send({
      "data": p0,
      "address": {
        "address": this.host,
        "port": this.ctrlPort,
        "family": 1
      }
    });
    v0.catch(function (p0) {
      console.error("XP send error: " + p0.message);
    });
    return;
  }
  onRpos(p0) {
    let v1, acc;
    let v0 = local_0_2(p0);
    if (!v0.isValid) {
      return;
    }
    v1 = Math.sqrt(v0.speedEast * v0.speedEast + v0.speedSouth * v0.speedSouth);
    acc = {
      "valid": true,
      "lat": v0.latitude,
      "lon": v0.longitude,
      "altFt": v0.elevation * 3.28084,
      "aglFt": v0.agl * 3.28084,
      "pitch": v0.pitch,
      "heading": v0.heading,
      "roll": v0.roll,
      "ias": v1 * 1.94384,
      "gs": v1 * 1.94384,
      "vs": v0.speedUp * 196.85,
      "onGround": false,
      "gear": 1,
      "flaps": 0,
      "n1": 0,
      "landingVs": 0,
      "landingGs": 0,
      "landingIas": 0,
      "landingPitch": 0,
      "landingRunway": ""
    };
    acc.onGround = acc.aglFt < 6;
    this.detectLanding(acc);
    this.latest = acc;
    if (this.telemetryCb !== null) {
      this.telemetryCb(acc);
    }
    return;
  }
  detectLanding(p0) {
    let v0;
    if (!this.prevOnGround && p0.onGround && Math.abs(this.latest.vs) > 50 && this.latest.valid) {
      v0 = {
        "vs": this.latest.vs,
        "gs": 0,
        "ias": this.latest.ias,
        "pitch": this.latest.pitch,
        "runway": ""
      };
      if (this.landingCb !== null) {
        this.landingCb(v0);
      }
    }
    this.prevOnGround = p0.onGround;
  }
  cmdPath(p0) {
    switch (p0) {
      case SimCmd.GEAR_TOGGLE:
        return "sim/flight_controls/landing_gear_toggle";
      case SimCmd.FLAPS_UP:
        return "sim/flight_controls/flaps_up";
      case SimCmd.FLAPS_DOWN:
        return "sim/flight_controls/flaps_down";
      case SimCmd.PARKING_BRAKE_TOGGLE:
        return "sim/flight_controls/brakes_toggle_max";
      case SimCmd.AP_MASTER:
        return "sim/autopilot/servos_toggle";
      case SimCmd.AP_HDG:
        return "sim/autopilot/heading";
      case SimCmd.AP_ALT:
        return "sim/autopilot/altitude";
      case SimCmd.AP_APR:
        return "sim/autopilot/approach";
      case SimCmd.AP_VS:
        return "sim/autopilot/vertical_speed";
      case SimCmd.SPEEDBRAKE_TOGGLE:
        return "sim/flight_controls/speed_brakes_toggle";
      case SimCmd.THROTTLE_UP:
        return "sim/engines/throttle_up";
      case SimCmd.THROTTLE_DOWN:
        return "sim/engines/throttle_down";
      case SimCmd.BARO_STD:
        return "sim/instruments/barometer_std";
      case SimCmd.LIGHT_LANDING_TOGGLE:
        return "sim/lights/landing_lights_toggle";
      case SimCmd.LIGHT_BEACON_TOGGLE:
        return "sim/lights/beacon_lights_toggle";
      case SimCmd.LIGHT_STROBE_TOGGLE:
        return "sim/lights/strobe_lights_toggle";
      case SimCmd.LIGHT_NAV_TOGGLE:
        return "sim/lights/nav_lights_toggle";
      default:
        return "";
    }
  }
  sendCommand(p0, p1) {
    let v0 = this.cmdPath(p0);
    if (v0 === "") {
      console.warn("XP unknown command id: " + p0);
      return;
    }
    this.sendCmndPath(v0);
    return;
  }
  sendCmndPath(p0) {
    let v4;
    let v2 = local_0_1(p0);
    let v3 = new Uint8Array(5 + v2.length + 1);
    v3[0] = 67;
    v3[1] = 77;
    v3[2] = 78;
    v3[3] = 68;
    v3[4] = 0;
    for (v4 = 0; v4 < v2.length; v4 += 1) {
      v3[5 + v4] = v2[v4];
    }
    v3[5 + v2.length] = 0;
    this.rawSend(v3.buffer);
  }
  sendVar(p0, p1) {
    if (p0 === SimCmd.VAR_THROTTLE) {
      this.sendDref("sim/cockpit2/engine/actuators/throttle_ratio_all", p1);
    }
  }
  sendDataXp(p0, p1) {
    let v5, v6;
    let v2 = 0;
    let v4 = new Uint8Array(5 + 4 + 32);
    v4[0] = 68;
    v4[1] = 65;
    v4[2] = 84;
    v4[3] = 65;
    v4[4] = 0;
    v6 = new DataView(v4.buffer);
    v6.setInt32(5, p0, true);
    for (v5 = 5 + 4; v2 < 8; v2 += 1) {
      v6.setFloat32(v5, v2 < p1.length ? p1[v2] : -999, true);
      v5 += 4;
    }
    this.rawSend(v4.buffer);
  }
  sendDref(p0, p1) {
    let v5, v6, v7;
    let v3 = local_0_1(p0);
    let v4 = new Uint8Array(509);
    v4[0] = 68;
    v4[1] = 82;
    v4[2] = 69;
    v4[3] = 70;
    v4[4] = 0;
    v5 = new DataView(v4.buffer);
    v5.setFloat32(5, p1, true);
    for (v6 = 0; v6 < v3.length; v6 += 1) {
      v4[9 + v6] = v3[v6];
    }
    for (v7 = 9 + v3.length; v7 < 509; v7 += 1) {
      v4[v7] = 32;
    }
    v5.setUint8(9 + v3.length, 0);
    this.rawSend(v4.buffer);
  }
  sendAxis(p0) {
    let v1 /*AXIS_AILERON*/ = p0[AXIS_AILERON] ?? 0;
    let v2 /*AXIS_ELEVATOR*/ = p0[AXIS_ELEVATOR] ?? 0;
    let v3 /*AXIS_RUDDER*/ = p0[AXIS_RUDDER] ?? 0;
    let v4 /*AXIS_THROTTLE*/ = p0[AXIS_THROTTLE] ?? 0;
    let v5 /*AXIS_BRAKE*/ = p0[AXIS_BRAKE] ?? 0;
    this.sendDataXp(8, [v2, v1, v3, -999, -999, -999, -999, -999]);
    this.sendDref("sim/cockpit2/engine/actuators/throttle_ratio_all", 0.2 + v4 * 0.8);
    this.sendDref("sim/cockpit2/engine/actuators/throttle_rev_ratio_all", 0);
    this.sendDref("sim/cockpit2/controls/parking_brake_ratio", v5 > 0.5 ? 1 : 0);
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
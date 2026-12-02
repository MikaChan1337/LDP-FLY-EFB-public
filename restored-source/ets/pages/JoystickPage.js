/*
* class name:L&entry/src/main/ets/pages/JoystickPage&;
* Source code created from a .abc file.
*/
import curves from "@native:ohos.curves";
import window from "@ohos:window";
let local_0_0 = function (p0) {
  let v2;
  let v1 = 0;
  for (v2 = new Uint8Array(p0.length); v1 < p0.length; v1 += 1) {
    v2[v1] = p0.charCodeAt(v1) & 127;
  }
  return v2;
};
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class JoystickPage extends ViewPU {
  constructor(p0, p1, p2, p3, p4, p5) {
    let v1;
    if (p3 === undefined) {
      p3 = -1;
    }
    if (p4 === undefined) {
      p4 = undefined;
    }
    v1 = super(p0, p2, p3, p5);
    if (typeof p4 === "function") {
      v1.paramsGenerator_ = p4;
    }
    v1.__joystickX = new ObservedPropertySimplePU(120, v1, "joystickX");
    v1.__joystickY = new ObservedPropertySimplePU(120, v1, "joystickY");
    v1.__throttleValue = new ObservedPropertySimplePU(0, v1, "throttleValue");
    v1.udp = null;
    v1.transport = null;
    v1.xpIp = "";
    v1.xpPort = 49000;
    v1.windowClass = null;
    v1.aileron = 0;
    v1.elevator = 0;
    v1.rudder = 0;
    v1.throttleAxis = 0;
    v1.brake = 0;
    v1.joystickFingerId = -1;
    v1.throttleFingerId = -1;
    v1.prevThrottleCmd = 0;
    v1.setInitiallyProvidedValue(p1);
    v1.finalizeConstruction();
    return v1;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.joystickX !== undefined) {
      this.joystickX = p0.joystickX;
    }
    if (p0.joystickY !== undefined) {
      this.joystickY = p0.joystickY;
    }
    if (p0.throttleValue !== undefined) {
      this.throttleValue = p0.throttleValue;
    }
    if (p0.udp !== undefined) {
      this.udp = p0.udp;
    }
    if (p0.transport !== undefined) {
      this.transport = p0.transport;
    }
    if (p0.xpIp !== undefined) {
      this.xpIp = p0.xpIp;
    }
    if (p0.xpPort !== undefined) {
      this.xpPort = p0.xpPort;
    }
    if (p0.windowClass !== undefined) {
      this.windowClass = p0.windowClass;
    }
    if (p0.aileron !== undefined) {
      this.aileron = p0.aileron;
    }
    if (p0.elevator !== undefined) {
      this.elevator = p0.elevator;
    }
    if (p0.rudder !== undefined) {
      this.rudder = p0.rudder;
    }
    if (p0.throttleAxis !== undefined) {
      this.throttleAxis = p0.throttleAxis;
    }
    if (p0.brake !== undefined) {
      this.brake = p0.brake;
    }
    if (p0.joystickFingerId !== undefined) {
      this.joystickFingerId = p0.joystickFingerId;
    }
    if (p0.throttleFingerId !== undefined) {
      this.throttleFingerId = p0.throttleFingerId;
    }
    if (p0.prevThrottleCmd !== undefined) {
      this.prevThrottleCmd = p0.prevThrottleCmd;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__joystickX.purgeDependencyOnElmtId(p0);
    this.__joystickY.purgeDependencyOnElmtId(p0);
    this.__throttleValue.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__joystickX.aboutToBeDeleted();
    this.__joystickY.aboutToBeDeleted();
    this.__throttleValue.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get joystickX() {
    return this.__joystickX.get();
  }
  set joystickX(p0) {
    this.__joystickX.set(p0);
  }
  get joystickY() {
    return this.__joystickY.get();
  }
  set joystickY(p0) {
    this.__joystickY.set(p0);
  }
  get throttleValue() {
    return this.__throttleValue.get();
  }
  set throttleValue(p0) {
    this.__throttleValue.set(p0);
  }
  static getEntryName() {
    return "JoystickPage";
  }
  aboutToAppear() {
    this.transport = AppStorage.get("simTransport") || null;
    this.udp = AppStorage.get("udpSocket") || null;
    this.xpIp = AppStorage.get("xplaneIp") || "192.168.1.100";
    this.xpPort = parseInt(AppStorage.get("xplanePort") || "49000");
    try {
      this.windowClass = getContext(this).windowStage.getMainWindowSync();
    } catch (catchAcc) {}
  }
  onPageShow() {
    let local_1_0 = this;
    local_1_0.setJoystickFullscreen(true);
    setTimeout(function () {
      local_1_0.setJoystickFullscreen(true);
    }, 300);
  }
  onPageHide() {
    this.setJoystickFullscreen(false);
  }
  aboutToDisappear() {
    this.setPreferredOrientation(window.Orientation.UNSPECIFIED);
  }
  setJoystickFullscreen(p0) {
    if (this.windowClass === null) {
      try {
        this.windowClass = getContext(this).windowStage.getMainWindowSync();
      } catch (catchAcc) {
        return;
      }
    }
    try {
      if (p0) {
        this.windowClass.setPreferredOrientation(2);
        this.windowClass.setWindowLayoutFullScreen(true);
        this.windowClass.setWindowSystemBarProperties({
          "statusBarColor": "#00000000",
          "navigationBarColor": "#00000000",
          "statusBarContentColor": "#FFFFFFFF"
        });
        this.windowClass.setWindowKeepScreenOn(true);
        this.windowClass.setWindowBackgroundColor("#0D0D1A");
      } else {
        this.windowClass.setWindowLayoutFullScreen(false);
        this.windowClass.setWindowSystemBarProperties({
          "statusBarColor": "#00000000",
          "navigationBarColor": "#00000000",
          "statusBarContentColor": "#ffffffff"
        });
        this.windowClass.setWindowKeepScreenOn(false);
      }
    } catch (catchAcc) {}
  }
  setPreferredOrientation(p0) {
    try {
      if (this.windowClass) {
        this.windowClass.setPreferredOrientation(p0);
      }
    } catch (catchAcc) {}
  }
  sendDataXp(p0, p1) {
    let v0, v2, v4, v5, v6;
    if (this.udp === null) {
      return;
    }
    v2 = 0;
    v4 = new Uint8Array(5 + 4 + 32);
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
    v0 = this.udp.send({
      "data": v4.buffer,
      "address": {
        "address": this.xpIp,
        "port": this.xpPort,
        "family": 1
      }
    });
    v0.catch(function () {});
    return;
  }
  sendDref(p0, p1) {
    let v0, v3, v4, v5, v6, v8;
    if (this.udp === null) {
      return;
    }
    v4 = local_0_0(p0);
    v5 = new Uint8Array(509);
    v5[0] = 68;
    v5[1] = 82;
    v5[2] = 69;
    v5[3] = 70;
    v5[4] = 0;
    v8 = new DataView(new ArrayBuffer(4));
    v8.setFloat32(0, p1, true);
    v5[5] = v8.getUint8(0);
    v5[6] = v8.getUint8(1);
    v5[7] = v8.getUint8(2);
    v5[8] = v8.getUint8(3);
    for (v6 = 0; v6 < v4.length; v6 += 1) {
      v5[9 + v6] = v4[v6];
    }
    v5[9 + v4.length] = 0;
    for (v0 = 9 + v4.length + 1; v0 < 509; v0 += 1) {
      v5[v0] = 32;
    }
    v3 = {
      "data": v5.buffer.slice(0),
      "address": {
        "address": this.xpIp,
        "port": this.xpPort,
        "family": 1
      }
    };
    this.udp.send(v3).catch(function () {});
    return;
  }
  sendJoystick(p0, p1) {
    this.aileron = p0;
    this.elevator = p1;
    this.pushAxes();
  }
  pushAxes() {
    if (this.transport === null) {
      this.sendDataXp(8, [this.elevator, this.aileron, this.rudder, -999, -999, -999, -999, -999]);
      return;
    }
    this.transport.sendAxis([this.aileron, this.elevator, this.rudder, this.throttleAxis, this.brake]);
    return;
  }
  sendThrottleChange(p0) {
    let v0 = 0;
    let v1 = p0 - this.prevThrottleCmd > 0 ? "sim/engines/throttle_up" : "sim/engines/throttle_down";
    while (v0 < Math.min(Math.abs(p0 - this.prevThrottleCmd), 100)) {
      this.sendCommand(v1);
      v0 += 1;
    }
    this.prevThrottleCmd = p0;
  }
  sendCommand(p0) {
    let v2, v3, v4;
    if (this.udp === null) {
      return;
    }
    v2 = local_0_0(p0);
    v3 = new Uint8Array(5 + v2.length + 1);
    v3[0] = 67;
    v3[1] = 77;
    v3[2] = 78;
    v3[3] = 68;
    v3[4] = 0;
    for (v4 = 0; v4 < v2.length; v4 += 1) {
      v3[5 + v4] = v2[v4];
    }
    v3[5 + v2.length] = 0;
    v3 = {
      "data": v3.buffer.slice(0),
      "address": {
        "address": this.xpIp,
        "port": this.xpPort,
        "family": 1
      }
    };
    this.udp.send(v3).catch(function () {});
    return;
  }
  findTouch(p0, p1) {
    let v0;
    for (v0 = 0; v0 < p0.length; v0 += 1) {
      if (p0[v0].id === p1) {
        return p0[v0];
      }
    }
    return null;
  }
  updateJoystick(p0, p1) {
    let v4 = Math.sqrt((p0 - 120) * (p0 - 120) + (p1 - 120) * (p1 - 120));
    if (v4 <= 70) {
      this.joystickX = p0;
      this.joystickY = p1;
    } else {
      this.joystickX = 120 + (p0 - 120) / v4 * 70;
      this.joystickY = 120 + (p1 - 120) / v4 * 70;
    }
    this.sendJoystick((this.joystickX - 120) / 70, (this.joystickY - 120) / 70);
  }
  updateThrottle(p0) {
    let v0 = Math.max(0, Math.min(1, 1 - p0 / 280));
    this.throttleValue = Math.round(v0 * 150 - 50);
    this.throttleAxis = v0;
    if (this.transport === null) {
      v0 = Math.round(v0 * 100);
      this.sendThrottleChange(v0);
    } else {
      this.pushAxes();
    }
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.height("100%");
      Row.backgroundColor("#0D0D1A");
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("50%");
      Column.height("100%");
      Column.justifyContent(FlexAlign.Center);
      Column.backgroundColor("#1A1A2E");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("摇杆");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#FFFFFF");
      Text.margin({
        "bottom": 16
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Stack.create();
      Stack.width(240);
      Stack.height(240);
      Stack.onTouch(function (p0) {
        let v0;
        switch (p0.type) {
          case TouchType.Down:
            v0 = p0.changedTouches.length > 0 ? p0.changedTouches[0] : null;
            if (v0 !== null) {
              local_1_0.joystickFingerId = v0.id;
              local_1_0.updateJoystick(v0.x, v0.y);
            }
            break;
          case TouchType.Move:
            if (local_1_0.joystickFingerId < 0) {
              return;
            }
            v0 = local_1_0.findTouch(p0.changedTouches, local_1_0.joystickFingerId);
            if (v0 !== null) {
              local_1_0.updateJoystick(v0.x, v0.y);
            }
            break;
          case TouchType.Up:
          case TouchType.Cancel:
            if (local_1_0.joystickFingerId < 0) {
              return;
            }
            if (local_1_0.findTouch(p0.changedTouches, local_1_0.joystickFingerId) === null) {
              return;
            }
            local_1_0.joystickFingerId = -1;
            Context.animateTo({
              "curve": curves.springMotion()
            }, function () {
              local_1_0.joystickX = 120;
              local_1_0.joystickY = 120;
            });
            local_1_0.sendJoystick(0, 0);
            break;
        }
      });
    }, Stack);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Circle.create();
      Circle.width(240);
      Circle.height(240);
      Circle.fill("#333344");
      Circle.opacity(0.5);
    }, Circle);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Circle.create();
      Circle.width(100);
      Circle.height(100);
      Circle.fill("#2E86C1");
      Circle.position({
        "x": local_1_0.joystickX - 50,
        "y": local_1_0.joystickY - 50
      });
      Circle.shadow({
        "radius": 10,
        "color": "#80000000",
        "offsetX": 0,
        "offsetY": 4
      });
    }, Circle);
    Stack.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("50%");
      Column.height("100%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
      Column.backgroundColor("#1A1A2E");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("最大 " + local_1_0.throttleValue.toFixed(0));
      Text.fontSize(14);
      Text.fontColor("#5DADE2");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Stack.create({
        "alignContent": Alignment.Bottom
      });
      Stack.width(70);
      Stack.height(280);
      Stack.onTouch(function (p0) {
        let v0;
        switch (p0.type) {
          case TouchType.Down:
            v0 = p0.changedTouches.length > 0 ? p0.changedTouches[0] : null;
            if (v0 !== null) {
              local_1_0.throttleFingerId = v0.id;
              local_1_0.updateThrottle(v0.y);
            }
            break;
          case TouchType.Move:
            if (local_1_0.throttleFingerId < 0) {
              return;
            }
            v0 = local_1_0.findTouch(p0.changedTouches, local_1_0.throttleFingerId);
            if (v0 !== null) {
              local_1_0.updateThrottle(v0.y);
            }
            break;
          case TouchType.Up:
          case TouchType.Cancel:
            if (local_1_0.throttleFingerId < 0) {
              return;
            }
            if (local_1_0.findTouch(p0.changedTouches, local_1_0.throttleFingerId) !== null) {
              local_1_0.throttleFingerId = -1;
            }
            break;
        }
      });
    }, Stack);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width(16);
      Column.height(280);
      Column.backgroundColor("#333344");
      Column.borderRadius(8);
    }, Column);
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width(16);
      Column.height((local_1_0.throttleValue + 50) / 150 * 280);
      Column.backgroundColor("#2E86C1");
      Column.borderRadius(8);
    }, Column);
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width(44);
      Column.height(22);
      Column.backgroundColor("#5DADE2");
      Column.borderRadius(11);
      Column.translate({
        "y": -258 * (local_1_0.throttleValue + 50) / 150
      });
    }, Column);
    Column.pop();
    Stack.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("反推");
      Text.fontSize(14);
      Text.fontColor("#E74C3C");
      Text.margin({
        "top": 4
      });
    }, Text);
    Text.pop();
    Column.pop();
    Row.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new JoystickPage(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/JoystickPage",
  "pageFullPath": "entry/src/main/ets/pages/JoystickPage",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
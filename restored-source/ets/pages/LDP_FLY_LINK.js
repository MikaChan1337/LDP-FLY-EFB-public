/*
* class name:L&entry/src/main/ets/pages/LDP_FLY_LINK&;
* Source code created from a .abc file.
*/
import { HdsNavigation } from "@hms:hds.hdsBaseComponent";
import { HdsTabs } from "@hms:hds.hdsBaseComponent";
import { HdsTabsController } from "@hms:hds.hdsBaseComponent";
import { MapComponent } from "@bundle:com.huawei.hms.mapservice.kit/mapLibrary/ets/MapComponent";
import { MembershipUtil } from "@normalized:N&&&entry/src/main/ets/utils/MembershipUtil&";
import { MsfsBridgeTransport } from "@normalized:N&&&entry/src/main/ets/utils/MsfsBridgeTransport&";
import { SimCmd } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { SimPlatform } from "@normalized:N&&&entry/src/main/ets/utils/SimTransport&";
import { XpTransport } from "@normalized:N&&&entry/src/main/ets/utils/XpTransport&";
import curves from "@native:ohos.curves";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import promptAction from "@ohos:promptAction";
import router from "@ohos:router";
import window from "@ohos:window";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
PersistentStorage.persistProp("xplaneIp", "192.168.1.100");
PersistentStorage.persistProp("xplanePort", "49000");
PersistentStorage.persistProp("localPort", "49001");
PersistentStorage.persistProp("simPlatform", "XP");
PersistentStorage.persistProp("msfsHost", "192.168.1.100");
PersistentStorage.persistProp("msfsCtrlPort", "9003");
PersistentStorage.persistProp("msfsAxisPort", "9004");
PersistentStorage.persistProp("msfsLocalPort", "9005");
PersistentStorage.persistProp("msfsPairing", "");
class DataRow extends ViewPU {
  constructor(p0, p1, p2, p3, p4, p5) {
    let v0;
    if (p3 === undefined) {
      p3 = -1;
    }
    if (p4 === undefined) {
      p4 = undefined;
    }
    v0 = super(p0, p2, p3, p5);
    if (typeof p4 === "function") {
      v0.paramsGenerator_ = p4;
    }
    v0.__label = new SynchedPropertySimpleOneWayPU(p1.label, v0, "label");
    v0.__value = new SynchedPropertySimpleOneWayPU(p1.value, v0, "value");
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.label === undefined) {
      this.__label.set("");
    }
    if (p0.value === undefined) {
      this.__value.set("");
    }
  }
  updateStateVars(p0) {
    this.__label.reset(p0.label);
    this.__value.reset(p0.value);
  }
  purgeVariableDependenciesOnElmtId(p0) {
    this.__label.purgeDependencyOnElmtId(p0);
    this.__value.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__label.aboutToBeDeleted();
    this.__value.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get label() {
    return this.__label.get();
  }
  set label(p0) {
    this.__label.set(p0);
  }
  get value() {
    return this.__value.get();
  }
  set value(p0) {
    this.__value.set(p0);
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.padding({
        "top": 3,
        "bottom": 3
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.label);
      Text.fontSize(13);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Blank.create();
    }, Blank);
    Blank.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.value);
      Text.fontSize(13);
      Text.fontWeight(FontWeight.Medium);
      Text.fontColor("#1a1a1a");
    }, Text);
    Text.pop();
    Row.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
class SectionTitle extends ViewPU {
  constructor(p0, p1, p2, p3, p4, p5) {
    let v0;
    if (p3 === undefined) {
      p3 = -1;
    }
    if (p4 === undefined) {
      p4 = undefined;
    }
    v0 = super(p0, p2, p3, p5);
    if (typeof p4 === "function") {
      v0.paramsGenerator_ = p4;
    }
    v0.__text = new SynchedPropertySimpleOneWayPU(p1.text, v0, "text");
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.text === undefined) {
      this.__text.set("");
    }
  }
  updateStateVars(p0) {
    this.__text.reset(p0.text);
  }
  purgeVariableDependenciesOnElmtId(p0) {
    this.__text.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__text.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get text() {
    return this.__text.get();
  }
  set text(p0) {
    this.__text.set(p0);
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.text);
      Text.fontSize(15);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#2E86C1");
      Text.margin({
        "top": 14,
        "bottom": 6
      });
      Text.width("100%");
    }, Text);
    Text.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
class ConfigInput extends ViewPU {
  constructor(p0, p1, p2, p3, p4, p5) {
    let v0;
    if (p3 === undefined) {
      p3 = -1;
    }
    if (p4 === undefined) {
      p4 = undefined;
    }
    v0 = super(p0, p2, p3, p5);
    if (typeof p4 === "function") {
      v0.paramsGenerator_ = p4;
    }
    v0.__label = new SynchedPropertySimpleOneWayPU(p1.label, v0, "label");
    v0.__placeholder = new SynchedPropertySimpleOneWayPU(p1.placeholder, v0, "placeholder");
    v0.__value = new SynchedPropertySimpleOneWayPU(p1.value, v0, "value");
    v0.onChange = undefined;
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.label === undefined) {
      this.__label.set("");
    }
    if (p0.placeholder === undefined) {
      this.__placeholder.set("");
    }
    if (p0.value === undefined) {
      this.__value.set("");
    }
    if (p0.onChange !== undefined) {
      this.onChange = p0.onChange;
    }
  }
  updateStateVars(p0) {
    this.__label.reset(p0.label);
    this.__placeholder.reset(p0.placeholder);
    this.__value.reset(p0.value);
  }
  purgeVariableDependenciesOnElmtId(p0) {
    this.__label.purgeDependencyOnElmtId(p0);
    this.__placeholder.purgeDependencyOnElmtId(p0);
    this.__value.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__label.aboutToBeDeleted();
    this.__placeholder.aboutToBeDeleted();
    this.__value.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get label() {
    return this.__label.get();
  }
  set label(p0) {
    this.__label.set(p0);
  }
  get placeholder() {
    return this.__placeholder.get();
  }
  set placeholder(p0) {
    this.__placeholder.set(p0);
  }
  get value() {
    return this.__value.get();
  }
  set value(p0) {
    this.__value.set(p0);
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.margin({
        "bottom": 14
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.label);
      Text.fontSize(13);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
      Text.margin({
        "bottom": 4
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": local_1_0.placeholder,
        "text": local_1_0.value
      });
      TextInput.onChange(function (p0) {
        if (local_1_0.onChange) {
          local_1_0.onChange(p0);
        }
      });
      TextInput.height(44);
      TextInput.width("100%");
      TextInput.backgroundColor("#FFFFFF");
      TextInput.border({
        "color": "#D8D8D8",
        "width": 1
      });
      TextInput.borderRadius(10);
      TextInput.placeholderColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      TextInput.fontColor("#1a1a1a");
      TextInput.padding({
        "left": 14
      });
      TextInput.focusOnTouch(true);
    }, TextInput);
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
class ControlGroup extends ViewPU {
  constructor(p0, p1, p2, p3, p4, p5) {
    let v0;
    if (p3 === undefined) {
      p3 = -1;
    }
    if (p4 === undefined) {
      p4 = undefined;
    }
    v0 = super(p0, p2, p3, p5);
    if (typeof p4 === "function") {
      v0.paramsGenerator_ = p4;
    }
    v0.__title = new SynchedPropertySimpleOneWayPU(p1.title, v0, "title");
    v0.content = v0.emptyBuilder;
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.title === undefined) {
      this.__title.set("");
    }
    if (p0.content !== undefined) {
      this.content = p0.content;
    }
  }
  updateStateVars(p0) {
    this.__title.reset(p0.title);
  }
  purgeVariableDependenciesOnElmtId(p0) {
    this.__title.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__title.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get title() {
    return this.__title.get();
  }
  set title(p0) {
    this.__title.set(p0);
  }
  emptyBuilder(p0) {}
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding(12);
      Column.backgroundColor("#FFFFFF");
      Column.borderRadius(12);
      Column.margin({
        "bottom": 12
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.title);
      Text.fontSize(15);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#2E86C1");
      Text.margin({
        "top": 16,
        "bottom": 8
      });
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.content.bind(local_1_0)();
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
class ControlButton extends ViewPU {
  constructor(p0, p1, p2, p3, p4, p5) {
    let v0;
    if (p3 === undefined) {
      p3 = -1;
    }
    if (p4 === undefined) {
      p4 = undefined;
    }
    v0 = super(p0, p2, p3, p5);
    if (typeof p4 === "function") {
      v0.paramsGenerator_ = p4;
    }
    v0.__label = new SynchedPropertySimpleOneWayPU(p1.label, v0, "label");
    v0.onSend = undefined;
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.label === undefined) {
      this.__label.set("");
    }
    if (p0.onSend !== undefined) {
      this.onSend = p0.onSend;
    }
  }
  updateStateVars(p0) {
    this.__label.reset(p0.label);
  }
  purgeVariableDependenciesOnElmtId(p0) {
    this.__label.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__label.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get label() {
    return this.__label.get();
  }
  set label(p0) {
    this.__label.set(p0);
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel(local_1_0.label);
      Button.height(40);
      Button.width("100%");
      Button.margin({
        "bottom": 6
      });
      Button.backgroundColor("#007DFF");
      Button.fontColor("#FFFFFF");
      Button.borderRadius(8);
      Button.fontSize(14);
      Button.onClick(function () {
        if (local_1_0.onSend) {
          local_1_0.onSend();
        }
      });
    }, Button);
    Button.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
class LdpFlyLink extends ViewPU {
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
    v1.__xplaneIp = v1.createStorageLink("xplaneIp", "192.168.1.100", "xplaneIp");
    v1.__xplanePort = v1.createStorageLink("xplanePort", "49000", "xplanePort");
    v1.__localPort = v1.createStorageLink("localPort", "49001", "localPort");
    v1.__simPlatform = v1.createStorageLink("simPlatform", "XP", "simPlatform");
    v1.__msfsHost = v1.createStorageLink("msfsHost", "192.168.1.100", "msfsHost");
    v1.__msfsCtrlPort = v1.createStorageLink("msfsCtrlPort", "9003", "msfsCtrlPort");
    v1.__msfsAxisPort = v1.createStorageLink("msfsAxisPort", "9004", "msfsAxisPort");
    v1.__msfsLocalPort = v1.createStorageLink("msfsLocalPort", "9005", "msfsLocalPort");
    v1.__msfsPairing = v1.createStorageLink("msfsPairing", "", "msfsPairing");
    v1.__connStatus = new ObservedPropertySimplePU("未连接", v1, "connStatus");
    v1.__isConnected = new ObservedPropertySimplePU(false, v1, "isConnected");
    v1.__currentIndex = new ObservedPropertySimplePU(0, v1, "currentIndex");
    v1.__data = new ObservedPropertyObjectPU({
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
    }, v1, "data");
    v1.__showSheet = new ObservedPropertySimplePU(false, v1, "showSheet");
    v1.__btnScale = new ObservedPropertySimplePU(1, v1, "btnScale");
    v1.__dataOpacity = new ObservedPropertySimplePU(0, v1, "dataOpacity");
    v1.__joystickX = new ObservedPropertySimplePU(120, v1, "joystickX");
    v1.__joystickY = new ObservedPropertySimplePU(120, v1, "joystickY");
    v1.__throttleValue = new ObservedPropertySimplePU(0, v1, "throttleValue");
    v1.prevThrottleCmd = 0;
    v1.transport = null;
    v1.vipTimer = -1;
    v1.tabsController = new HdsTabsController();
    v1.mapOptions = undefined;
    v1.mapCallback = undefined;
    v1.mapController = undefined;
    v1.mapEventManager = undefined;
    v1.aircraftMarker = undefined;
    v1.aircraftMarkerId = "";
    v1.mapReady = false;
    v1.windowClass = null;
    v1.setInitiallyProvidedValue(p1);
    v1.finalizeConstruction();
    return v1;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.connStatus !== undefined) {
      this.connStatus = p0.connStatus;
    }
    if (p0.isConnected !== undefined) {
      this.isConnected = p0.isConnected;
    }
    if (p0.currentIndex !== undefined) {
      this.currentIndex = p0.currentIndex;
    }
    if (p0.data !== undefined) {
      this.data = p0.data;
    }
    if (p0.showSheet !== undefined) {
      this.showSheet = p0.showSheet;
    }
    if (p0.btnScale !== undefined) {
      this.btnScale = p0.btnScale;
    }
    if (p0.dataOpacity !== undefined) {
      this.dataOpacity = p0.dataOpacity;
    }
    if (p0.joystickX !== undefined) {
      this.joystickX = p0.joystickX;
    }
    if (p0.joystickY !== undefined) {
      this.joystickY = p0.joystickY;
    }
    if (p0.throttleValue !== undefined) {
      this.throttleValue = p0.throttleValue;
    }
    if (p0.prevThrottleCmd !== undefined) {
      this.prevThrottleCmd = p0.prevThrottleCmd;
    }
    if (p0.transport !== undefined) {
      this.transport = p0.transport;
    }
    if (p0.vipTimer !== undefined) {
      this.vipTimer = p0.vipTimer;
    }
    if (p0.tabsController !== undefined) {
      this.tabsController = p0.tabsController;
    }
    if (p0.mapOptions !== undefined) {
      this.mapOptions = p0.mapOptions;
    }
    if (p0.mapCallback !== undefined) {
      this.mapCallback = p0.mapCallback;
    }
    if (p0.mapController !== undefined) {
      this.mapController = p0.mapController;
    }
    if (p0.mapEventManager !== undefined) {
      this.mapEventManager = p0.mapEventManager;
    }
    if (p0.aircraftMarker !== undefined) {
      this.aircraftMarker = p0.aircraftMarker;
    }
    if (p0.aircraftMarkerId !== undefined) {
      this.aircraftMarkerId = p0.aircraftMarkerId;
    }
    if (p0.mapReady !== undefined) {
      this.mapReady = p0.mapReady;
    }
    if (p0.windowClass !== undefined) {
      this.windowClass = p0.windowClass;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__xplaneIp.purgeDependencyOnElmtId(p0);
    this.__xplanePort.purgeDependencyOnElmtId(p0);
    this.__localPort.purgeDependencyOnElmtId(p0);
    this.__simPlatform.purgeDependencyOnElmtId(p0);
    this.__msfsHost.purgeDependencyOnElmtId(p0);
    this.__msfsCtrlPort.purgeDependencyOnElmtId(p0);
    this.__msfsAxisPort.purgeDependencyOnElmtId(p0);
    this.__msfsLocalPort.purgeDependencyOnElmtId(p0);
    this.__msfsPairing.purgeDependencyOnElmtId(p0);
    this.__connStatus.purgeDependencyOnElmtId(p0);
    this.__isConnected.purgeDependencyOnElmtId(p0);
    this.__currentIndex.purgeDependencyOnElmtId(p0);
    this.__data.purgeDependencyOnElmtId(p0);
    this.__showSheet.purgeDependencyOnElmtId(p0);
    this.__btnScale.purgeDependencyOnElmtId(p0);
    this.__dataOpacity.purgeDependencyOnElmtId(p0);
    this.__joystickX.purgeDependencyOnElmtId(p0);
    this.__joystickY.purgeDependencyOnElmtId(p0);
    this.__throttleValue.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__xplaneIp.aboutToBeDeleted();
    this.__xplanePort.aboutToBeDeleted();
    this.__localPort.aboutToBeDeleted();
    this.__simPlatform.aboutToBeDeleted();
    this.__msfsHost.aboutToBeDeleted();
    this.__msfsCtrlPort.aboutToBeDeleted();
    this.__msfsAxisPort.aboutToBeDeleted();
    this.__msfsLocalPort.aboutToBeDeleted();
    this.__msfsPairing.aboutToBeDeleted();
    this.__connStatus.aboutToBeDeleted();
    this.__isConnected.aboutToBeDeleted();
    this.__currentIndex.aboutToBeDeleted();
    this.__data.aboutToBeDeleted();
    this.__showSheet.aboutToBeDeleted();
    this.__btnScale.aboutToBeDeleted();
    this.__dataOpacity.aboutToBeDeleted();
    this.__joystickX.aboutToBeDeleted();
    this.__joystickY.aboutToBeDeleted();
    this.__throttleValue.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get xplaneIp() {
    return this.__xplaneIp.get();
  }
  set xplaneIp(p0) {
    this.__xplaneIp.set(p0);
  }
  get xplanePort() {
    return this.__xplanePort.get();
  }
  set xplanePort(p0) {
    this.__xplanePort.set(p0);
  }
  get localPort() {
    return this.__localPort.get();
  }
  set localPort(p0) {
    this.__localPort.set(p0);
  }
  get simPlatform() {
    return this.__simPlatform.get();
  }
  set simPlatform(p0) {
    this.__simPlatform.set(p0);
  }
  get msfsHost() {
    return this.__msfsHost.get();
  }
  set msfsHost(p0) {
    this.__msfsHost.set(p0);
  }
  get msfsCtrlPort() {
    return this.__msfsCtrlPort.get();
  }
  set msfsCtrlPort(p0) {
    this.__msfsCtrlPort.set(p0);
  }
  get msfsAxisPort() {
    return this.__msfsAxisPort.get();
  }
  set msfsAxisPort(p0) {
    this.__msfsAxisPort.set(p0);
  }
  get msfsLocalPort() {
    return this.__msfsLocalPort.get();
  }
  set msfsLocalPort(p0) {
    this.__msfsLocalPort.set(p0);
  }
  get msfsPairing() {
    return this.__msfsPairing.get();
  }
  set msfsPairing(p0) {
    this.__msfsPairing.set(p0);
  }
  get connStatus() {
    return this.__connStatus.get();
  }
  set connStatus(p0) {
    this.__connStatus.set(p0);
  }
  get isConnected() {
    return this.__isConnected.get();
  }
  set isConnected(p0) {
    this.__isConnected.set(p0);
  }
  get currentIndex() {
    return this.__currentIndex.get();
  }
  set currentIndex(p0) {
    this.__currentIndex.set(p0);
  }
  get data() {
    return this.__data.get();
  }
  set data(p0) {
    this.__data.set(p0);
  }
  get showSheet() {
    return this.__showSheet.get();
  }
  set showSheet(p0) {
    this.__showSheet.set(p0);
  }
  get btnScale() {
    return this.__btnScale.get();
  }
  set btnScale(p0) {
    this.__btnScale.set(p0);
  }
  get dataOpacity() {
    return this.__dataOpacity.get();
  }
  set dataOpacity(p0) {
    this.__dataOpacity.set(p0);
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
    return "LdpFlyLink";
  }
  aboutToAppear() {
    let local_1_0 = this;
    local_1_0.mapOptions = {
      "position": {
        "target": {
          "latitude": 39.9,
          "longitude": 116.4
        },
        "zoom": 10
      }
    };
    local_1_0.mapCallback = function (p0, p1) {
      if (!p0) {
        local_1_0.mapController = p1;
        local_1_0.mapEventManager = local_1_0.mapController.getEventManager();
        local_1_0.mapReady = true;
        local_1_0.mapEventManager.on("markerClick", function () {
          local_1_0.showSheet = true;
        });
        local_1_0.addAircraftMarker();
      }
    };
    local_1_0.connectSim();
    try {
      local_1_0.windowClass = getContext(local_1_0).windowStage.getMainWindowSync();
    } catch (catchAcc) {}
  }
  onPageShow() {
    let local_1_0 = this;
    local_1_0.setImmersiveMode(true);
    setTimeout(function () {
      local_1_0.setImmersiveMode(true);
    }, 300);
    if (local_1_0.mapController !== undefined) {
      local_1_0.mapController.show();
    }
  }
  onPageHide() {
    if (this.mapController !== undefined) {
      this.mapController.hide();
    }
    this.setImmersiveMode(false);
  }
  aboutToDisappear() {
    this.setImmersiveMode(false);
    this.setPreferredOrientation(window.Orientation.UNSPECIFIED);
    this.disconnect();
    this.ensureWindowClass();
    if (this.windowClass) {
      try {
        this.windowClass.setWindowBackgroundColor("#FFFFFF");
      } catch (catchAcc) {}
    }
  }
  setPreferredOrientation(p0) {
    this.ensureWindowClass();
    try {
      if (this.windowClass) {
        this.windowClass.setPreferredOrientation(p0);
      }
    } catch (catchAcc) {}
  }
  setImmersiveMode(p0) {
    this.ensureWindowClass();
    try {
      if (this.windowClass) {
        if (p0) {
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
      }
    } catch (catchAcc) {}
  }
  ensureWindowClass() {
    if (this.windowClass === null) {
      try {
        this.windowClass = getContext(this).windowStage.getMainWindowSync();
      } catch (catchAcc) {}
    }
  }
  addAircraftMarker() {
    let v0, acc;
    let local_1_0 = this;
    if (local_1_0.mapController) {
      if (!local_1_0.data.isValid) {
        return;
      }
      v0 = local_1_0.mapController.addMarker({
        "position": {
          "latitude": local_1_0.data.latitude,
          "longitude": local_1_0.data.longitude
        },
        "icon": {
          "id": 16777363,
          "type": 20000,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "anchorU": 0.5,
        "anchorV": 0.5,
        "zIndex": 10,
        "visible": true,
        "clickable": true
      });
      acc = v0.then(function (p0) {
        p0.setRotation(local_1_0.data.heading);
        local_1_0.aircraftMarker = p0;
        local_1_0.aircraftMarkerId = p0.getId();
      });
      acc.catch(function () {});
    }
    return;
  }
  updateAircraftMarker() {
    if (this.aircraftMarker !== undefined) {
      this.aircraftMarker.setPosition({
        "latitude": this.data.latitude,
        "longitude": this.data.longitude
      });
      this.aircraftMarker.setRotation(this.data.heading);
    } else if (this.mapReady && this.data.isValid) {
      this.addAircraftMarker();
    }
  }
  async connectSim() {
    let v3 /*SimPlatform*/, v4 /*XpTransport*/;
    let local_1_0 = this;
    local_1_0.disconnect();
    if (local_1_0.simPlatform === "MSFS") {
      try {
        if (!(await MembershipUtil.isVip(getContext(local_1_0)))) {
          promptAction.openToast({
            "message": "MSFS 操控为会员功能，请先开通会员"
          });
          local_1_0.connStatus = "需要会员";
          local_1_0.isConnected = false;
          return undefined;
        }
        v3 = local_1_0.buildConfig();
        v4 = v3.platform === SimPlatform.MSFS ? new MsfsBridgeTransport(getContext(local_1_0)) : new XpTransport();
        local_1_0.transport = v4;
        v4.onStatus(function (p0, p1) {
          local_1_0.connStatus = p0;
          local_1_0.isConnected = p1;
        });
        v4.onTelemetry(function (p0) {
          local_1_0.onTelemetry(p0);
        });
        v4.onLanding(function (p0) {
          local_1_0.onLanding(p0);
        });
        AppStorage.setOrCreate("simTransport", v4);
        AppStorage.setOrCreate("simPlatform", local_1_0.simPlatform);
        await v4.connect(v3);
        if (v3.platform === SimPlatform.MSFS) {
          local_1_0.startVipGuard();
        }
        return undefined;
      } catch (catchAcc) {
        promptAction.openToast({
          "message": "会员状态校验失败，请检查网络后重试"
        });
        return undefined;
      }
    } else {
      v3 = local_1_0.buildConfig();
      v4 = v3.platform === SimPlatform.MSFS ? new MsfsBridgeTransport(getContext(local_1_0)) : new XpTransport();
      local_1_0.transport = v4;
      v4.onStatus(function (p0, p1) {
        local_1_0.connStatus = p0;
        local_1_0.isConnected = p1;
      });
      v4.onTelemetry(function (p0) {
        local_1_0.onTelemetry(p0);
      });
      v4.onLanding(function (p0) {
        local_1_0.onLanding(p0);
      });
      AppStorage.setOrCreate("simTransport", v4);
      AppStorage.setOrCreate("simPlatform", local_1_0.simPlatform);
      await v4.connect(v3);
      if (v3.platform === SimPlatform.MSFS) {
        local_1_0.startVipGuard();
      }
      return undefined;
    }
  }
  startVipGuard() {
    let local_1_0 = this;
    local_1_0.stopVipGuard();
    local_1_0.vipTimer = setInterval(function () {
      local_1_0.checkVipGuard();
    }, 5 * 60 * 1000);
  }
  stopVipGuard() {
    if (this.vipTimer !== -1) {
      clearInterval(this.vipTimer);
      this.vipTimer = -1;
    }
  }
  async checkVipGuard() {
    if (this.simPlatform === "MSFS") {
      if (!this.isConnected) {
        return undefined;
      }
      try {
        if (!(await MembershipUtil.isVip(getContext(this), true))) {
          this.disconnect();
          this.connStatus = "会员已过期";
          promptAction.openToast({
            "message": "会员已过期，MSFS 操控已停止"
          });
        }
      } catch (catchAcc) {}
    }
    return undefined;
  }
  buildConfig() {
    let v1;
    if (this.simPlatform === "MSFS") {
      v1 = {
        "platform": SimPlatform.MSFS,
        "host": this.msfsHost,
        "ctrlPort": parseInt(this.msfsCtrlPort) || 9003,
        "axisPort": parseInt(this.msfsAxisPort) || 9004,
        "localPort": parseInt(this.msfsLocalPort) || 9005,
        "pairingCode": this.msfsPairing
      };
      return v1;
    }
    return {
      "platform": SimPlatform.XP,
      "host": this.xplaneIp,
      "ctrlPort": parseInt(this.xplanePort) || 49000,
      "axisPort": 0,
      "localPort": parseInt(this.localPort) || 49001,
      "pairingCode": ""
    };
  }
  onTelemetry(p0) {
    let local_1_0 = this;
    local_1_0.data = {
      "longitude": p0.lon,
      "latitude": p0.lat,
      "elevation": p0.altFt / 3.28084,
      "agl": p0.aglFt / 3.28084,
      "pitch": p0.pitch,
      "heading": p0.heading,
      "roll": p0.roll,
      "speedEast": p0.gs * 0.514444,
      "speedUp": p0.vs / 196.85,
      "speedSouth": 0,
      "rollRate": 0,
      "pitchRate": 0,
      "yawRate": 0,
      "isValid": true
    };
    local_1_0.updateAircraftMarker();
    Context.animateTo({
      "curve": curves.springMotion()
    }, function () {
      local_1_0.dataOpacity = 1;
    });
  }
  onLanding(p0) {
    let v3;
    let v0 /*promptAction*/ = Math.abs(p0.vs);
    let v1 = "Hard";
    if (v0 < 100) {
      v1 = "Excellent";
    } else if (v0 < 200) {
      v1 = "Good";
    } else if (v0 < 400) {
      v1 = "Acceptable";
    } else if (v0 < 700) {
      v1 = "Poor";
    }
    v3 = {
      "message": null
    };
    v1 = "落地 " + v1 + " " + Math.round(p0.vs);
    v3.message = v1 + " fpm";
    promptAction.openToast(v3);
  }
  disconnect() {
    this.stopVipGuard();
    if (this.transport !== null) {
      try {
        this.transport.disconnect();
      } catch (catchAcc) {}
      this.transport = null;
    }
    this.isConnected = false;
    this.connStatus = "已断开";
  }
  sendCommand(p0) {
    if (this.transport === null) {
      return;
    }
    if (!this.isConnected) {
      return;
    }
    this.transport.sendCommand(p0);
    promptAction.openToast({
      "message": "已发送: " + p0
    });
    return;
  }
  sendVar(p0, p1) {
    if (this.transport === null) {
      return;
    }
    if (!this.isConnected) {
      return;
    }
    this.transport.sendVar(p0, p1);
    return;
  }
  sendAxis(p0) {
    if (this.transport === null) {
      return;
    }
    if (!this.isConnected) {
      return;
    }
    this.transport.sendAxis(p0);
    return;
  }
  onConnectTap() {
    let local_1_0 = this;
    Context.animateTo({
      "curve": curves.interpolatingSpring(0, 1, 200, 20)
    }, function () {
      local_1_0.btnScale = 0.92;
    });
    setTimeout(function () {
      Context.animateTo({
        "curve": curves.interpolatingSpring(0, 1.4, 200, 20)
      }, function () {
        local_1_0.btnScale = 1;
      });
    }, 100);
    local_1_0.connectSim();
  }
  onDisconnectTap() {
    this.disconnect();
  }
  sheetContent(p0) {
    this.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.padding({
        "left": 20,
        "right": 20
      });
    }, Column);
    this.observeComponentCreation2(function (p0, p1) {
      Text.create("X-Plane 飞行数据");
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#1a1a1a");
      Text.margin({
        "top": 8,
        "bottom": 12
      });
    }, Text);
    Text.pop();
    this.buildDataRows.bind(this)();
    Column.pop();
  }
  buildDataRows(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "bottom": 24
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*SectionTitle*/;
      if (p1) {
        v0 = new SectionTitle(local_1_0, {
          "text": "📍 位置"
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 493,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "text": "📍 位置"
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "text": "📍 位置"
        });
      }
    }, {
      "name": "SectionTitle"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "经度",
          "value": local_1_0.data.longitude.toFixed(6) + "°"
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 494,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "经度",
            "value": local_1_0.data.longitude.toFixed(6) + "°"
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "经度",
          "value": local_1_0.data.longitude.toFixed(6) + "°"
        });
      }
    }, {
      "name": "DataRow"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "纬度",
          "value": local_1_0.data.latitude.toFixed(6) + "°"
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 495,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "纬度",
            "value": local_1_0.data.latitude.toFixed(6) + "°"
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "纬度",
          "value": local_1_0.data.latitude.toFixed(6) + "°"
        });
      }
    }, {
      "name": "DataRow"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "海拔 MSL",
          "value": local_1_0.data.elevation.toFixed(1) + " m"
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 496,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "海拔 MSL",
            "value": local_1_0.data.elevation.toFixed(1) + " m"
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "海拔 MSL",
          "value": local_1_0.data.elevation.toFixed(1) + " m"
        });
      }
    }, {
      "name": "DataRow"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "离地高度 AGL",
          "value": local_1_0.data.agl.toFixed(1) + " m"
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 497,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "离地高度 AGL",
            "value": local_1_0.data.agl.toFixed(1) + " m"
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "离地高度 AGL",
          "value": local_1_0.data.agl.toFixed(1) + " m"
        });
      }
    }, {
      "name": "DataRow"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*SectionTitle*/;
      if (p1) {
        v0 = new SectionTitle(local_1_0, {
          "text": "✈️ 姿态"
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 498,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "text": "✈️ 姿态"
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "text": "✈️ 姿态"
        });
      }
    }, {
      "name": "SectionTitle"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "俯仰角",
          "value": local_1_0.data.pitch.toFixed(2) + "°"
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 499,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "俯仰角",
            "value": local_1_0.data.pitch.toFixed(2) + "°"
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "俯仰角",
          "value": local_1_0.data.pitch.toFixed(2) + "°"
        });
      }
    }, {
      "name": "DataRow"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "航向角",
          "value": local_1_0.data.heading.toFixed(2) + "°"
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 500,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "航向角",
            "value": local_1_0.data.heading.toFixed(2) + "°"
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "航向角",
          "value": local_1_0.data.heading.toFixed(2) + "°"
        });
      }
    }, {
      "name": "DataRow"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "翻滚角",
          "value": local_1_0.data.roll.toFixed(2) + "°"
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 501,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "翻滚角",
            "value": local_1_0.data.roll.toFixed(2) + "°"
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "翻滚角",
          "value": local_1_0.data.roll.toFixed(2) + "°"
        });
      }
    }, {
      "name": "DataRow"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*SectionTitle*/;
      if (p1) {
        v0 = new SectionTitle(local_1_0, {
          "text": "🚀 速度 (m/s)"
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 502,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "text": "🚀 速度 (m/s)"
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "text": "🚀 速度 (m/s)"
        });
      }
    }, {
      "name": "SectionTitle"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "东向速度",
          "value": local_1_0.data.speedEast.toFixed(2)
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 503,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "东向速度",
            "value": local_1_0.data.speedEast.toFixed(2)
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "东向速度",
          "value": local_1_0.data.speedEast.toFixed(2)
        });
      }
    }, {
      "name": "DataRow"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "上升速度",
          "value": local_1_0.data.speedUp.toFixed(2)
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 504,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "上升速度",
            "value": local_1_0.data.speedUp.toFixed(2)
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "上升速度",
          "value": local_1_0.data.speedUp.toFixed(2)
        });
      }
    }, {
      "name": "DataRow"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "南向速度",
          "value": local_1_0.data.speedSouth.toFixed(2)
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 505,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "南向速度",
            "value": local_1_0.data.speedSouth.toFixed(2)
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "南向速度",
          "value": local_1_0.data.speedSouth.toFixed(2)
        });
      }
    }, {
      "name": "DataRow"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*SectionTitle*/;
      if (p1) {
        v0 = new SectionTitle(local_1_0, {
          "text": "🔄 角速率 (rad/s)"
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 506,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "text": "🔄 角速率 (rad/s)"
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "text": "🔄 角速率 (rad/s)"
        });
      }
    }, {
      "name": "SectionTitle"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "滚转角速率",
          "value": local_1_0.data.rollRate.toFixed(4)
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 507,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "滚转角速率",
            "value": local_1_0.data.rollRate.toFixed(4)
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "滚转角速率",
          "value": local_1_0.data.rollRate.toFixed(4)
        });
      }
    }, {
      "name": "DataRow"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "俯仰角速率",
          "value": local_1_0.data.pitchRate.toFixed(4)
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 508,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "俯仰角速率",
            "value": local_1_0.data.pitchRate.toFixed(4)
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "俯仰角速率",
          "value": local_1_0.data.pitchRate.toFixed(4)
        });
      }
    }, {
      "name": "DataRow"
    });
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      if (p1) {
        v0 = new DataRow(local_1_0, {
          "label": "偏航角速率",
          "value": local_1_0.data.yawRate.toFixed(4)
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
          "line": 509,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "label": "偏航角速率",
            "value": local_1_0.data.yawRate.toFixed(4)
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "label": "偏航角速率",
          "value": local_1_0.data.yawRate.toFixed(4)
        });
      }
    }, {
      "name": "DataRow"
    });
    Column.pop();
  }
  TabBarItem(p0, p1, p2, p3) {
    let local_1_3 = this;
    let local_1_0 = p0;
    let local_1_2 = p1;
    let local_1_1 = p2;
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 4
      });
      Column.width("100%");
      Column.height("100%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Stack.create();
    }, Stack);
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      globalThis.Context.animation({
        "duration": 200,
        "curve": curves.springMotion(0.4, 0.8)
      });
      Text.fontSize(24);
      Text.fontColor("#888888");
      Text.opacity(local_1_3.currentIndex !== local_1_1 ? 1 : 0);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      globalThis.Context.animation({
        "duration": 200,
        "curve": curves.springMotion(0.4, 0.8)
      });
      Text.fontSize(24);
      Text.fontColor("#007AFF");
      Text.opacity(local_1_3.currentIndex === local_1_1 ? 1 : 0);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Stack.pop();
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Stack.create();
    }, Stack);
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_2);
      globalThis.Context.animation({
        "duration": 200,
        "curve": curves.springMotion(0.4, 0.8)
      });
      Text.fontSize(12);
      Text.fontColor("#888888");
      Text.opacity(local_1_3.currentIndex !== local_1_1 ? 1 : 0);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_2);
      globalThis.Context.animation({
        "duration": 200,
        "curve": curves.springMotion(0.4, 0.8)
      });
      Text.fontSize(12);
      Text.fontColor("#007AFF");
      Text.opacity(local_1_3.currentIndex === local_1_1 ? 1 : 0);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Stack.pop();
    Column.pop();
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Stack.create();
      Stack.width("100%");
      Stack.height("100%");
    }, Stack);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      HdsNavigation.create(new NavPathStack(), {
        "moduleName": "entry",
        "pagePath": "entry/src/main/ets/pages/LDP_FLY_LINK",
        "isUserCreateStack": false
      });
      HdsNavigation.hideBackButton(true);
      HdsNavigation.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
      HdsNavigation.width("100%");
      HdsNavigation.height("100%");
    }, HdsNavigation);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      HdsTabs.create({
        "controller": local_1_0.tabsController
      });
      HdsTabs.barOverlap(true);
      HdsTabs.barPosition(BarPosition.End);
      HdsTabs.vertical(false);
      HdsTabs.scrollable(false);
      HdsTabs.onChange(function (p0) {
        local_1_0.currentIndex = p0;
      });
      HdsTabs.barFloatingStyle({
        "barWidth": {
          "smallWidth": 300,
          "mediumWidth": 440,
          "largeWidth": 560
        },
        "barBottomMargin": 24,
        "gradientMask": {
          "maskColor": "#66F1F3F5",
          "maskHeight": 72
        },
        "systemMaterialEffect": {
          "materialType": hdsMaterial.MaterialType.ADAPTIVE,
          "materialLevel": hdsMaterial.MaterialLevel.ADAPTIVE
        }
      });
    }, HdsTabs);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TabContent.create(function () {
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Scroll.create();
          Scroll.width("100%");
          Scroll.height("100%");
          Scroll.backgroundColor({
            "id": 16777260,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          });
        }, Scroll);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Column.create();
          Column.width("100%");
        }, Column);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Blank.create();
          Blank.height(48);
        }, Blank);
        Blank.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Text.create(local_1_0.simPlatform === "XP" ? "X-Plane 11/12操控" : "MSFS 2020/2024操控");
          Text.fontSize(14);
          Text.fontColor({
            "id": 16777276,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          });
          Text.margin({
            "bottom": 24
          });
        }, Text);
        Text.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Column.create();
          Column.width("100%");
          Column.padding({
            "left": 24,
            "right": 24
          });
          Column.margin({
            "bottom": 14
          });
        }, Column);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Text.create("模拟器平台");
          Text.fontSize(13);
          Text.fontColor({
            "id": 16777276,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          });
          Text.width("100%");
          Text.margin({
            "bottom": 6
          });
        }, Text);
        Text.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Row.create({
            "space": 10
          });
          Row.width("100%");
        }, Row);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Button.createWithLabel("X-Plane（直连）");
          Button.layoutWeight(1);
          Button.height(40);
          Button.fontSize(14);
          Button.borderRadius(10);
          Button.backgroundColor(local_1_0.simPlatform === "XP" ? "#007DFF" : "#E8E8E8");
          Button.fontColor(local_1_0.simPlatform === "XP" ? "#FFFFFF" : "#333333");
          Button.onClick(function () {
            if (local_1_0.simPlatform !== "XP") {
              local_1_0.simPlatform = "XP";
              local_1_0.disconnect();
            }
          });
        }, Button);
        Button.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Button.createWithLabel("MSFS（需 PC 端）");
          Button.layoutWeight(1);
          Button.height(40);
          Button.fontSize(14);
          Button.borderRadius(10);
          Button.backgroundColor(local_1_0.simPlatform === "MSFS" ? "#007DFF" : "#E8E8E8");
          Button.fontColor(local_1_0.simPlatform === "MSFS" ? "#FFFFFF" : "#333333");
          Button.onClick(function () {
            if (local_1_0.simPlatform !== "MSFS") {
              local_1_0.simPlatform = "MSFS";
              local_1_0.disconnect();
            }
          });
        }, Button);
        Button.pop();
        Row.pop();
        Column.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_1_0.simPlatform === "XP") {
            local_1_0.ifElseBranchUpdateFunction(0, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Column.create();
                Column.width("100%");
                Column.padding({
                  "left": 24,
                  "right": 24
                });
              }, Column);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0 /*ConfigInput*/;
                if (p1) {
                  v0 = new ConfigInput(local_1_0, {
                    "label": "X-Plane IP 地址",
                    "placeholder": "例如 192.168.1.100",
                    "value": local_1_0.xplaneIp,
                    "onChange": function (p0) {
                      local_1_0.xplaneIp = p0;
                    }
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 598,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "X-Plane IP 地址",
                      "placeholder": "例如 192.168.1.100",
                      "value": local_1_0.xplaneIp,
                      "onChange": function (p0) {
                        local_1_0.xplaneIp = p0;
                      }
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "X-Plane IP 地址",
                    "placeholder": "例如 192.168.1.100",
                    "value": local_1_0.xplaneIp
                  });
                }
              }, {
                "name": "ConfigInput"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0 /*ConfigInput*/;
                if (p1) {
                  v0 = new ConfigInput(local_1_0, {
                    "label": "X-Plane 接收端口",
                    "placeholder": "默认 49000",
                    "value": local_1_0.xplanePort,
                    "onChange": function (p0) {
                      local_1_0.xplanePort = p0;
                    }
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 599,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "X-Plane 接收端口",
                      "placeholder": "默认 49000",
                      "value": local_1_0.xplanePort,
                      "onChange": function (p0) {
                        local_1_0.xplanePort = p0;
                      }
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "X-Plane 接收端口",
                    "placeholder": "默认 49000",
                    "value": local_1_0.xplanePort
                  });
                }
              }, {
                "name": "ConfigInput"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0 /*ConfigInput*/;
                if (p1) {
                  v0 = new ConfigInput(local_1_0, {
                    "label": "本地监听端口",
                    "placeholder": "默认 49001",
                    "value": local_1_0.localPort,
                    "onChange": function (p0) {
                      local_1_0.localPort = p0;
                    }
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 600,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "本地监听端口",
                      "placeholder": "默认 49001",
                      "value": local_1_0.localPort,
                      "onChange": function (p0) {
                        local_1_0.localPort = p0;
                      }
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "本地监听端口",
                    "placeholder": "默认 49001",
                    "value": local_1_0.localPort
                  });
                }
              }, {
                "name": "ConfigInput"
              });
              Column.pop();
            });
          } else {
            local_1_0.ifElseBranchUpdateFunction(1, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Column.create();
                Column.width("100%");
                Column.padding({
                  "left": 24,
                  "right": 24
                });
              }, Column);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0 /*ConfigInput*/;
                if (p1) {
                  v0 = new ConfigInput(local_1_0, {
                    "label": "PC 端 IP 地址",
                    "placeholder": "运行 LDP 桥的电脑 IP",
                    "value": local_1_0.msfsHost,
                    "onChange": function (p0) {
                      local_1_0.msfsHost = p0;
                    }
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 604,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "PC 端 IP 地址",
                      "placeholder": "运行 LDP 桥的电脑 IP",
                      "value": local_1_0.msfsHost,
                      "onChange": function (p0) {
                        local_1_0.msfsHost = p0;
                      }
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "PC 端 IP 地址",
                    "placeholder": "运行 LDP 桥的电脑 IP",
                    "value": local_1_0.msfsHost
                  });
                }
              }, {
                "name": "ConfigInput"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0 /*ConfigInput*/;
                if (p1) {
                  v0 = new ConfigInput(local_1_0, {
                    "label": "控制端口",
                    "placeholder": "默认 9003",
                    "value": local_1_0.msfsCtrlPort,
                    "onChange": function (p0) {
                      local_1_0.msfsCtrlPort = p0;
                    }
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 605,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "控制端口",
                      "placeholder": "默认 9003",
                      "value": local_1_0.msfsCtrlPort,
                      "onChange": function (p0) {
                        local_1_0.msfsCtrlPort = p0;
                      }
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "控制端口",
                    "placeholder": "默认 9003",
                    "value": local_1_0.msfsCtrlPort
                  });
                }
              }, {
                "name": "ConfigInput"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0 /*ConfigInput*/;
                if (p1) {
                  v0 = new ConfigInput(local_1_0, {
                    "label": "摇杆端口",
                    "placeholder": "默认 9004",
                    "value": local_1_0.msfsAxisPort,
                    "onChange": function (p0) {
                      local_1_0.msfsAxisPort = p0;
                    }
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 606,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "摇杆端口",
                      "placeholder": "默认 9004",
                      "value": local_1_0.msfsAxisPort,
                      "onChange": function (p0) {
                        local_1_0.msfsAxisPort = p0;
                      }
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "摇杆端口",
                    "placeholder": "默认 9004",
                    "value": local_1_0.msfsAxisPort
                  });
                }
              }, {
                "name": "ConfigInput"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0 /*ConfigInput*/;
                if (p1) {
                  v0 = new ConfigInput(local_1_0, {
                    "label": "配对码（PC 端显示）",
                    "placeholder": "6 位数字",
                    "value": local_1_0.msfsPairing,
                    "onChange": function (p0) {
                      local_1_0.msfsPairing = p0;
                    }
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 607,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "配对码（PC 端显示）",
                      "placeholder": "6 位数字",
                      "value": local_1_0.msfsPairing,
                      "onChange": function (p0) {
                        local_1_0.msfsPairing = p0;
                      }
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "配对码（PC 端显示）",
                    "placeholder": "6 位数字",
                    "value": local_1_0.msfsPairing
                  });
                }
              }, {
                "name": "ConfigInput"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create("需在电脑上运行 LDP FLY 桥，且与手机处于同一局域网。MSFS 操控为会员功能。");
                Text.fontSize(12);
                Text.fontColor({
                  "id": 16777276,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Text.width("100%");
                Text.margin({
                  "bottom": 8
                });
              }, Text);
              Text.pop();
              Column.pop();
            });
          }
        }, If);
        If.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Column.create();
          Column.width("100%");
          Column.padding({
            "left": 24,
            "right": 24
          });
        }, Column);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Button.createWithLabel(local_1_0.isConnected ? "断开连接" : "连接");
          Button.onClick(function () {
            if (local_1_0.isConnected) {
              local_1_0.onDisconnectTap();
            } else {
              local_1_0.onConnectTap();
            }
          });
          Button.height(48);
          Button.width("100%");
          Button.backgroundColor(local_1_0.isConnected ? "#E74C3C" : "#007DFF");
          Button.fontColor("#FFFFFF");
          Button.borderRadius(12);
          Button.fontSize(16);
          Button.fontWeight(FontWeight.Bold);
          Button.scale({
            "x": local_1_0.btnScale,
            "y": local_1_0.btnScale
          });
        }, Button);
        Button.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Row.create();
          Row.width("100%");
          Row.justifyContent(FlexAlign.Center);
          Row.margin({
            "top": 10
          });
        }, Row);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Circle.create();
          Circle.width(8);
          Circle.height(8);
          Circle.fill(local_1_0.isConnected ? "#00CC66" : "#999999");
          Circle.margin({
            "right": 6
          });
        }, Circle);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Text.create(local_1_0.connStatus);
          Text.fontSize(13);
          Text.fontColor(local_1_0.isConnected ? "#00CC66" : {
            "id": 16777276,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          });
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_1_0.data.isValid) {
            local_1_0.ifElseBranchUpdateFunction(0, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Column.create();
                Column.width("100%");
                Column.padding({
                  "left": 24,
                  "right": 24,
                  "bottom": 24
                });
              }, Column);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Divider.create();
                Divider.color({
                  "id": 16777261,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Divider.height(1);
                Divider.margin({
                  "top": 20,
                  "bottom": 8
                });
              }, Divider);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create("实时飞行数据");
                Text.fontSize(16);
                Text.fontWeight(FontWeight.Bold);
                Text.fontColor("#1a1a1a");
                Text.margin({
                  "bottom": 8
                });
                Text.scale({
                  "x": local_1_0.dataOpacity,
                  "y": local_1_0.dataOpacity
                });
              }, Text);
              Text.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0;
                if (p1) {
                  v0 = new DataRow(local_1_0, {
                    "label": "经度",
                    "value": local_1_0.data.longitude.toFixed(6) + "°"
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 637,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "经度",
                      "value": local_1_0.data.longitude.toFixed(6) + "°"
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "经度",
                    "value": local_1_0.data.longitude.toFixed(6) + "°"
                  });
                }
              }, {
                "name": "DataRow"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0;
                if (p1) {
                  v0 = new DataRow(local_1_0, {
                    "label": "纬度",
                    "value": local_1_0.data.latitude.toFixed(6) + "°"
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 638,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "纬度",
                      "value": local_1_0.data.latitude.toFixed(6) + "°"
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "纬度",
                    "value": local_1_0.data.latitude.toFixed(6) + "°"
                  });
                }
              }, {
                "name": "DataRow"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0;
                if (p1) {
                  v0 = new DataRow(local_1_0, {
                    "label": "海拔 MSL",
                    "value": local_1_0.data.elevation.toFixed(1) + " m"
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 639,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "海拔 MSL",
                      "value": local_1_0.data.elevation.toFixed(1) + " m"
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "海拔 MSL",
                    "value": local_1_0.data.elevation.toFixed(1) + " m"
                  });
                }
              }, {
                "name": "DataRow"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0;
                if (p1) {
                  v0 = new DataRow(local_1_0, {
                    "label": "离地高度 AGL",
                    "value": local_1_0.data.agl.toFixed(1) + " m"
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 640,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "离地高度 AGL",
                      "value": local_1_0.data.agl.toFixed(1) + " m"
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "离地高度 AGL",
                    "value": local_1_0.data.agl.toFixed(1) + " m"
                  });
                }
              }, {
                "name": "DataRow"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Divider.create();
                Divider.color({
                  "id": 16777261,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Divider.height(1);
                Divider.margin({
                  "top": 8,
                  "bottom": 8
                });
              }, Divider);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0;
                if (p1) {
                  v0 = new DataRow(local_1_0, {
                    "label": "俯仰角",
                    "value": local_1_0.data.pitch.toFixed(2) + "°"
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 642,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "俯仰角",
                      "value": local_1_0.data.pitch.toFixed(2) + "°"
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "俯仰角",
                    "value": local_1_0.data.pitch.toFixed(2) + "°"
                  });
                }
              }, {
                "name": "DataRow"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0;
                if (p1) {
                  v0 = new DataRow(local_1_0, {
                    "label": "航向角",
                    "value": local_1_0.data.heading.toFixed(2) + "°"
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 643,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "航向角",
                      "value": local_1_0.data.heading.toFixed(2) + "°"
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "航向角",
                    "value": local_1_0.data.heading.toFixed(2) + "°"
                  });
                }
              }, {
                "name": "DataRow"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0;
                if (p1) {
                  v0 = new DataRow(local_1_0, {
                    "label": "翻滚角",
                    "value": local_1_0.data.roll.toFixed(2) + "°"
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 644,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "翻滚角",
                      "value": local_1_0.data.roll.toFixed(2) + "°"
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "翻滚角",
                    "value": local_1_0.data.roll.toFixed(2) + "°"
                  });
                }
              }, {
                "name": "DataRow"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Divider.create();
                Divider.color({
                  "id": 16777261,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Divider.height(1);
                Divider.margin({
                  "top": 8,
                  "bottom": 8
                });
              }, Divider);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0;
                if (p1) {
                  v0 = new DataRow(local_1_0, {
                    "label": "东向速度",
                    "value": local_1_0.data.speedEast.toFixed(2) + " m/s"
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 646,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "东向速度",
                      "value": local_1_0.data.speedEast.toFixed(2) + " m/s"
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "东向速度",
                    "value": local_1_0.data.speedEast.toFixed(2) + " m/s"
                  });
                }
              }, {
                "name": "DataRow"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0;
                if (p1) {
                  v0 = new DataRow(local_1_0, {
                    "label": "上升速度",
                    "value": local_1_0.data.speedUp.toFixed(2) + " m/s"
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 647,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "上升速度",
                      "value": local_1_0.data.speedUp.toFixed(2) + " m/s"
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "上升速度",
                    "value": local_1_0.data.speedUp.toFixed(2) + " m/s"
                  });
                }
              }, {
                "name": "DataRow"
              });
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v0;
                if (p1) {
                  v0 = new DataRow(local_1_0, {
                    "label": "南向速度",
                    "value": local_1_0.data.speedSouth.toFixed(2) + " m/s"
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                    "line": 648,
                    "col": 21
                  });
                  ViewPU.create(v0);
                  v0.paramsGenerator_ = function () {
                    return {
                      "label": "南向速度",
                      "value": local_1_0.data.speedSouth.toFixed(2) + " m/s"
                    };
                  };
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "label": "南向速度",
                    "value": local_1_0.data.speedSouth.toFixed(2) + " m/s"
                  });
                }
              }, {
                "name": "DataRow"
              });
              Column.pop();
            });
          } else {
            local_1_0.ifElseBranchUpdateFunction(1, function () {});
          }
        }, If);
        If.pop();
        Column.pop();
        Scroll.pop();
      });
      TabContent.tabBar({
        "builder": function () {
          local_1_0.TabBarItem("󰗱", "遥测", 0);
        }
      });
    }, TabContent);
    TabContent.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TabContent.create(function () {
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Stack.create();
          Stack.width("100%");
          Stack.height("100%");
          Stack.bindSheet({
            "value": local_1_0.showSheet,
            "changeEvent": function (p0) {
              local_1_0.showSheet = p0;
            }
          }, {
            "builder": local_1_0.sheetContent.bind(local_1_0)
          }, {
            "height": 520,
            "dragBar": true
          });
        }, Stack);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          __Common__.create();
          __Common__.width("100%");
          __Common__.height("100%");
        }, __Common__);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          let v0 /*MapComponent*/;
          if (p1) {
            v0 = new MapComponent(local_1_0, {
              "mapOptions": local_1_0.mapOptions,
              "mapCallback": local_1_0.mapCallback
            }, undefined, p0, function () {}, {
              "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
              "line": 659,
              "col": 15
            });
            ViewPU.create(v0);
            v0.paramsGenerator_ = function () {
              return {
                "mapOptions": local_1_0.mapOptions,
                "mapCallback": local_1_0.mapCallback
              };
            };
          } else {
            local_1_0.updateStateVarsOfChildByElmtId(p0, {});
          }
        }, {
          "name": "MapComponent"
        });
        __Common__.pop();
        Stack.pop();
      });
      TabContent.tabBar({
        "builder": function () {
          local_1_0.TabBarItem("󰇂", "地图", 1);
        }
      });
    }, TabContent);
    TabContent.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TabContent.create(function () {
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Scroll.create();
          Scroll.width("100%");
          Scroll.height("100%");
          Scroll.backgroundColor({
            "id": 16777260,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          });
        }, Scroll);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Column.create();
          Column.width("100%");
          Column.padding({
            "left": 20,
            "right": 20
          });
        }, Column);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Blank.create();
          Blank.height(48);
        }, Blank);
        Blank.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Text.create("X-Plane 控制面板");
          Text.fontSize(18);
          Text.fontWeight(FontWeight.Bold);
          Text.fontColor("#1a1a1a");
          Text.margin({
            "bottom": 20
          });
        }, Text);
        Text.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          let v0 /*ControlGroup*/;
          if (p1) {
            v0 = new ControlGroup(local_1_0, {
              "title": "✈️ 飞行控制",
              "content": function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v0 /*ControlButton*/;
                  if (p1) {
                    v0 = new ControlButton(local_1_0, {
                      "label": "襟翼上",
                      "onSend": function () {
                        return local_1_0.sendCommand(SimCmd.FLAPS_UP);
                      }
                    }, undefined, p0, function () {}, {
                      "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                      "line": 676,
                      "col": 19
                    });
                    ViewPU.create(v0);
                    v0.paramsGenerator_ = function () {
                      return {
                        "label": "襟翼上",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.FLAPS_UP);
                        }
                      };
                    };
                  } else {
                    local_1_0.updateStateVarsOfChildByElmtId(p0, {
                      "label": "襟翼上"
                    });
                  }
                }, {
                  "name": "ControlButton"
                });
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v0 /*ControlButton*/;
                  if (p1) {
                    v0 = new ControlButton(local_1_0, {
                      "label": "襟翼下",
                      "onSend": function () {
                        return local_1_0.sendCommand(SimCmd.FLAPS_DOWN);
                      }
                    }, undefined, p0, function () {}, {
                      "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                      "line": 677,
                      "col": 19
                    });
                    ViewPU.create(v0);
                    v0.paramsGenerator_ = function () {
                      return {
                        "label": "襟翼下",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.FLAPS_DOWN);
                        }
                      };
                    };
                  } else {
                    local_1_0.updateStateVarsOfChildByElmtId(p0, {
                      "label": "襟翼下"
                    });
                  }
                }, {
                  "name": "ControlButton"
                });
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v0 /*ControlButton*/;
                  if (p1) {
                    v0 = new ControlButton(local_1_0, {
                      "label": "起落架收放",
                      "onSend": function () {
                        return local_1_0.sendCommand(SimCmd.GEAR_TOGGLE);
                      }
                    }, undefined, p0, function () {}, {
                      "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                      "line": 678,
                      "col": 19
                    });
                    ViewPU.create(v0);
                    v0.paramsGenerator_ = function () {
                      return {
                        "label": "起落架收放",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.GEAR_TOGGLE);
                        }
                      };
                    };
                  } else {
                    local_1_0.updateStateVarsOfChildByElmtId(p0, {
                      "label": "起落架收放"
                    });
                  }
                }, {
                  "name": "ControlButton"
                });
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v0 /*ControlButton*/;
                  if (p1) {
                    v0 = new ControlButton(local_1_0, {
                      "label": "驻车刹车",
                      "onSend": function () {
                        return local_1_0.sendCommand(SimCmd.PARKING_BRAKE_TOGGLE);
                      }
                    }, undefined, p0, function () {}, {
                      "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                      "line": 679,
                      "col": 19
                    });
                    ViewPU.create(v0);
                    v0.paramsGenerator_ = function () {
                      return {
                        "label": "驻车刹车",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.PARKING_BRAKE_TOGGLE);
                        }
                      };
                    };
                  } else {
                    local_1_0.updateStateVarsOfChildByElmtId(p0, {
                      "label": "驻车刹车"
                    });
                  }
                }, {
                  "name": "ControlButton"
                });
              }
            }, undefined, p0, function () {}, {
              "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
              "line": 675,
              "col": 17
            });
            ViewPU.create(v0);
            v0.paramsGenerator_ = function () {
              return {
                "title": "✈️ 飞行控制",
                "content": function () {
                  local_1_0.observeComponentCreation2(function (p0, p1) {
                    let v0 /*ControlButton*/;
                    if (p1) {
                      v0 = new ControlButton(local_1_0, {
                        "label": "襟翼上",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.FLAPS_UP);
                        }
                      }, undefined, p0, function () {}, {
                        "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                        "line": 676,
                        "col": 19
                      });
                      ViewPU.create(v0);
                      v0.paramsGenerator_ = function () {
                        return {
                          "label": "襟翼上",
                          "onSend": function () {
                            return local_1_0.sendCommand(SimCmd.FLAPS_UP);
                          }
                        };
                      };
                    } else {
                      local_1_0.updateStateVarsOfChildByElmtId(p0, {
                        "label": "襟翼上"
                      });
                    }
                  }, {
                    "name": "ControlButton"
                  });
                  local_1_0.observeComponentCreation2(function (p0, p1) {
                    let v0 /*ControlButton*/;
                    if (p1) {
                      v0 = new ControlButton(local_1_0, {
                        "label": "襟翼下",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.FLAPS_DOWN);
                        }
                      }, undefined, p0, function () {}, {
                        "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                        "line": 677,
                        "col": 19
                      });
                      ViewPU.create(v0);
                      v0.paramsGenerator_ = function () {
                        return {
                          "label": "襟翼下",
                          "onSend": function () {
                            return local_1_0.sendCommand(SimCmd.FLAPS_DOWN);
                          }
                        };
                      };
                    } else {
                      local_1_0.updateStateVarsOfChildByElmtId(p0, {
                        "label": "襟翼下"
                      });
                    }
                  }, {
                    "name": "ControlButton"
                  });
                  local_1_0.observeComponentCreation2(function (p0, p1) {
                    let v0 /*ControlButton*/;
                    if (p1) {
                      v0 = new ControlButton(local_1_0, {
                        "label": "起落架收放",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.GEAR_TOGGLE);
                        }
                      }, undefined, p0, function () {}, {
                        "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                        "line": 678,
                        "col": 19
                      });
                      ViewPU.create(v0);
                      v0.paramsGenerator_ = function () {
                        return {
                          "label": "起落架收放",
                          "onSend": function () {
                            return local_1_0.sendCommand(SimCmd.GEAR_TOGGLE);
                          }
                        };
                      };
                    } else {
                      local_1_0.updateStateVarsOfChildByElmtId(p0, {
                        "label": "起落架收放"
                      });
                    }
                  }, {
                    "name": "ControlButton"
                  });
                  local_1_0.observeComponentCreation2(function (p0, p1) {
                    let v0 /*ControlButton*/;
                    if (p1) {
                      v0 = new ControlButton(local_1_0, {
                        "label": "驻车刹车",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.PARKING_BRAKE_TOGGLE);
                        }
                      }, undefined, p0, function () {}, {
                        "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                        "line": 679,
                        "col": 19
                      });
                      ViewPU.create(v0);
                      v0.paramsGenerator_ = function () {
                        return {
                          "label": "驻车刹车",
                          "onSend": function () {
                            return local_1_0.sendCommand(SimCmd.PARKING_BRAKE_TOGGLE);
                          }
                        };
                      };
                    } else {
                      local_1_0.updateStateVarsOfChildByElmtId(p0, {
                        "label": "驻车刹车"
                      });
                    }
                  }, {
                    "name": "ControlButton"
                  });
                }
              };
            };
          } else {
            local_1_0.updateStateVarsOfChildByElmtId(p0, {
              "title": "✈️ 飞行控制"
            });
          }
        }, {
          "name": "ControlGroup"
        });
        local_1_0.observeComponentCreation2(function (p0, p1) {
          let v0 /*ControlGroup*/;
          if (p1) {
            v0 = new ControlGroup(local_1_0, {
              "title": "🧭 航电",
              "content": function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v0 /*ControlButton*/;
                  if (p1) {
                    v0 = new ControlButton(local_1_0, {
                      "label": "自动驾驶主开关",
                      "onSend": function () {
                        return local_1_0.sendCommand(SimCmd.AP_MASTER);
                      }
                    }, undefined, p0, function () {}, {
                      "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                      "line": 683,
                      "col": 19
                    });
                    ViewPU.create(v0);
                    v0.paramsGenerator_ = function () {
                      return {
                        "label": "自动驾驶主开关",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.AP_MASTER);
                        }
                      };
                    };
                  } else {
                    local_1_0.updateStateVarsOfChildByElmtId(p0, {
                      "label": "自动驾驶主开关"
                    });
                  }
                }, {
                  "name": "ControlButton"
                });
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v0 /*ControlButton*/;
                  if (p1) {
                    v0 = new ControlButton(local_1_0, {
                      "label": "航向模式",
                      "onSend": function () {
                        return local_1_0.sendCommand(SimCmd.AP_HDG);
                      }
                    }, undefined, p0, function () {}, {
                      "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                      "line": 684,
                      "col": 19
                    });
                    ViewPU.create(v0);
                    v0.paramsGenerator_ = function () {
                      return {
                        "label": "航向模式",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.AP_HDG);
                        }
                      };
                    };
                  } else {
                    local_1_0.updateStateVarsOfChildByElmtId(p0, {
                      "label": "航向模式"
                    });
                  }
                }, {
                  "name": "ControlButton"
                });
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v0 /*ControlButton*/;
                  if (p1) {
                    v0 = new ControlButton(local_1_0, {
                      "label": "高度模式",
                      "onSend": function () {
                        return local_1_0.sendCommand(SimCmd.AP_ALT);
                      }
                    }, undefined, p0, function () {}, {
                      "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                      "line": 685,
                      "col": 19
                    });
                    ViewPU.create(v0);
                    v0.paramsGenerator_ = function () {
                      return {
                        "label": "高度模式",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.AP_ALT);
                        }
                      };
                    };
                  } else {
                    local_1_0.updateStateVarsOfChildByElmtId(p0, {
                      "label": "高度模式"
                    });
                  }
                }, {
                  "name": "ControlButton"
                });
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v0 /*ControlButton*/;
                  if (p1) {
                    v0 = new ControlButton(local_1_0, {
                      "label": "进近模式",
                      "onSend": function () {
                        return local_1_0.sendCommand(SimCmd.AP_APR);
                      }
                    }, undefined, p0, function () {}, {
                      "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                      "line": 686,
                      "col": 19
                    });
                    ViewPU.create(v0);
                    v0.paramsGenerator_ = function () {
                      return {
                        "label": "进近模式",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.AP_APR);
                        }
                      };
                    };
                  } else {
                    local_1_0.updateStateVarsOfChildByElmtId(p0, {
                      "label": "进近模式"
                    });
                  }
                }, {
                  "name": "ControlButton"
                });
              }
            }, undefined, p0, function () {}, {
              "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
              "line": 682,
              "col": 17
            });
            ViewPU.create(v0);
            v0.paramsGenerator_ = function () {
              return {
                "title": "🧭 航电",
                "content": function () {
                  local_1_0.observeComponentCreation2(function (p0, p1) {
                    let v0 /*ControlButton*/;
                    if (p1) {
                      v0 = new ControlButton(local_1_0, {
                        "label": "自动驾驶主开关",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.AP_MASTER);
                        }
                      }, undefined, p0, function () {}, {
                        "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                        "line": 683,
                        "col": 19
                      });
                      ViewPU.create(v0);
                      v0.paramsGenerator_ = function () {
                        return {
                          "label": "自动驾驶主开关",
                          "onSend": function () {
                            return local_1_0.sendCommand(SimCmd.AP_MASTER);
                          }
                        };
                      };
                    } else {
                      local_1_0.updateStateVarsOfChildByElmtId(p0, {
                        "label": "自动驾驶主开关"
                      });
                    }
                  }, {
                    "name": "ControlButton"
                  });
                  local_1_0.observeComponentCreation2(function (p0, p1) {
                    let v0 /*ControlButton*/;
                    if (p1) {
                      v0 = new ControlButton(local_1_0, {
                        "label": "航向模式",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.AP_HDG);
                        }
                      }, undefined, p0, function () {}, {
                        "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                        "line": 684,
                        "col": 19
                      });
                      ViewPU.create(v0);
                      v0.paramsGenerator_ = function () {
                        return {
                          "label": "航向模式",
                          "onSend": function () {
                            return local_1_0.sendCommand(SimCmd.AP_HDG);
                          }
                        };
                      };
                    } else {
                      local_1_0.updateStateVarsOfChildByElmtId(p0, {
                        "label": "航向模式"
                      });
                    }
                  }, {
                    "name": "ControlButton"
                  });
                  local_1_0.observeComponentCreation2(function (p0, p1) {
                    let v0 /*ControlButton*/;
                    if (p1) {
                      v0 = new ControlButton(local_1_0, {
                        "label": "高度模式",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.AP_ALT);
                        }
                      }, undefined, p0, function () {}, {
                        "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                        "line": 685,
                        "col": 19
                      });
                      ViewPU.create(v0);
                      v0.paramsGenerator_ = function () {
                        return {
                          "label": "高度模式",
                          "onSend": function () {
                            return local_1_0.sendCommand(SimCmd.AP_ALT);
                          }
                        };
                      };
                    } else {
                      local_1_0.updateStateVarsOfChildByElmtId(p0, {
                        "label": "高度模式"
                      });
                    }
                  }, {
                    "name": "ControlButton"
                  });
                  local_1_0.observeComponentCreation2(function (p0, p1) {
                    let v0 /*ControlButton*/;
                    if (p1) {
                      v0 = new ControlButton(local_1_0, {
                        "label": "进近模式",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.AP_APR);
                        }
                      }, undefined, p0, function () {}, {
                        "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                        "line": 686,
                        "col": 19
                      });
                      ViewPU.create(v0);
                      v0.paramsGenerator_ = function () {
                        return {
                          "label": "进近模式",
                          "onSend": function () {
                            return local_1_0.sendCommand(SimCmd.AP_APR);
                          }
                        };
                      };
                    } else {
                      local_1_0.updateStateVarsOfChildByElmtId(p0, {
                        "label": "进近模式"
                      });
                    }
                  }, {
                    "name": "ControlButton"
                  });
                }
              };
            };
          } else {
            local_1_0.updateStateVarsOfChildByElmtId(p0, {
              "title": "🧭 航电"
            });
          }
        }, {
          "name": "ControlGroup"
        });
        local_1_0.observeComponentCreation2(function (p0, p1) {
          let v0 /*ControlGroup*/;
          if (p1) {
            v0 = new ControlGroup(local_1_0, {
              "title": "🔧 其他",
              "content": function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v0 /*ControlButton*/;
                  if (p1) {
                    v0 = new ControlButton(local_1_0, {
                      "label": "减速板开关",
                      "onSend": function () {
                        return local_1_0.sendCommand(SimCmd.SPEEDBRAKE_TOGGLE);
                      }
                    }, undefined, p0, function () {}, {
                      "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                      "line": 690,
                      "col": 19
                    });
                    ViewPU.create(v0);
                    v0.paramsGenerator_ = function () {
                      return {
                        "label": "减速板开关",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.SPEEDBRAKE_TOGGLE);
                        }
                      };
                    };
                  } else {
                    local_1_0.updateStateVarsOfChildByElmtId(p0, {
                      "label": "减速板开关"
                    });
                  }
                }, {
                  "name": "ControlButton"
                });
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v0 /*ControlButton*/;
                  if (p1) {
                    v0 = new ControlButton(local_1_0, {
                      "label": "加油门",
                      "onSend": function () {
                        return local_1_0.sendCommand(SimCmd.THROTTLE_UP);
                      }
                    }, undefined, p0, function () {}, {
                      "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                      "line": 691,
                      "col": 19
                    });
                    ViewPU.create(v0);
                    v0.paramsGenerator_ = function () {
                      return {
                        "label": "加油门",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.THROTTLE_UP);
                        }
                      };
                    };
                  } else {
                    local_1_0.updateStateVarsOfChildByElmtId(p0, {
                      "label": "加油门"
                    });
                  }
                }, {
                  "name": "ControlButton"
                });
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v0 /*ControlButton*/;
                  if (p1) {
                    v0 = new ControlButton(local_1_0, {
                      "label": "减油门",
                      "onSend": function () {
                        return local_1_0.sendCommand(SimCmd.THROTTLE_DOWN);
                      }
                    }, undefined, p0, function () {}, {
                      "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                      "line": 692,
                      "col": 19
                    });
                    ViewPU.create(v0);
                    v0.paramsGenerator_ = function () {
                      return {
                        "label": "减油门",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.THROTTLE_DOWN);
                        }
                      };
                    };
                  } else {
                    local_1_0.updateStateVarsOfChildByElmtId(p0, {
                      "label": "减油门"
                    });
                  }
                }, {
                  "name": "ControlButton"
                });
              }
            }, undefined, p0, function () {}, {
              "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
              "line": 689,
              "col": 17
            });
            ViewPU.create(v0);
            v0.paramsGenerator_ = function () {
              return {
                "title": "🔧 其他",
                "content": function () {
                  local_1_0.observeComponentCreation2(function (p0, p1) {
                    let v0 /*ControlButton*/;
                    if (p1) {
                      v0 = new ControlButton(local_1_0, {
                        "label": "减速板开关",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.SPEEDBRAKE_TOGGLE);
                        }
                      }, undefined, p0, function () {}, {
                        "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                        "line": 690,
                        "col": 19
                      });
                      ViewPU.create(v0);
                      v0.paramsGenerator_ = function () {
                        return {
                          "label": "减速板开关",
                          "onSend": function () {
                            return local_1_0.sendCommand(SimCmd.SPEEDBRAKE_TOGGLE);
                          }
                        };
                      };
                    } else {
                      local_1_0.updateStateVarsOfChildByElmtId(p0, {
                        "label": "减速板开关"
                      });
                    }
                  }, {
                    "name": "ControlButton"
                  });
                  local_1_0.observeComponentCreation2(function (p0, p1) {
                    let v0 /*ControlButton*/;
                    if (p1) {
                      v0 = new ControlButton(local_1_0, {
                        "label": "加油门",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.THROTTLE_UP);
                        }
                      }, undefined, p0, function () {}, {
                        "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                        "line": 691,
                        "col": 19
                      });
                      ViewPU.create(v0);
                      v0.paramsGenerator_ = function () {
                        return {
                          "label": "加油门",
                          "onSend": function () {
                            return local_1_0.sendCommand(SimCmd.THROTTLE_UP);
                          }
                        };
                      };
                    } else {
                      local_1_0.updateStateVarsOfChildByElmtId(p0, {
                        "label": "加油门"
                      });
                    }
                  }, {
                    "name": "ControlButton"
                  });
                  local_1_0.observeComponentCreation2(function (p0, p1) {
                    let v0 /*ControlButton*/;
                    if (p1) {
                      v0 = new ControlButton(local_1_0, {
                        "label": "减油门",
                        "onSend": function () {
                          return local_1_0.sendCommand(SimCmd.THROTTLE_DOWN);
                        }
                      }, undefined, p0, function () {}, {
                        "page": "entry/src/main/ets/pages/LDP_FLY_LINK.ets",
                        "line": 692,
                        "col": 19
                      });
                      ViewPU.create(v0);
                      v0.paramsGenerator_ = function () {
                        return {
                          "label": "减油门",
                          "onSend": function () {
                            return local_1_0.sendCommand(SimCmd.THROTTLE_DOWN);
                          }
                        };
                      };
                    } else {
                      local_1_0.updateStateVarsOfChildByElmtId(p0, {
                        "label": "减油门"
                      });
                    }
                  }, {
                    "name": "ControlButton"
                  });
                }
              };
            };
          } else {
            local_1_0.updateStateVarsOfChildByElmtId(p0, {
              "title": "🔧 其他"
            });
          }
        }, {
          "name": "ControlGroup"
        });
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Blank.create();
          Blank.height(80);
        }, Blank);
        Blank.pop();
        Column.pop();
        Scroll.pop();
      });
      TabContent.tabBar({
        "builder": function () {
          local_1_0.TabBarItem("󰋽", "控制", 2);
        }
      });
    }, TabContent);
    TabContent.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TabContent.create(function () {
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Column.create();
          Column.width("100%");
          Column.height("100%");
          Column.backgroundColor({
            "id": 16777260,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          });
        }, Column);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Blank.create();
          Blank.height(48);
        }, Blank);
        Blank.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Text.create("虚拟摇杆控制");
          Text.fontSize(20);
          Text.fontWeight(FontWeight.Bold);
          Text.fontColor("#1a1a1a");
        }, Text);
        Text.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Text.create("横屏模式提供更好的操控体验");
          Text.fontSize(14);
          Text.fontColor({
            "id": 16777276,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          });
          Text.margin({
            "top": 8,
            "bottom": 40
          });
        }, Text);
        Text.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Button.createWithLabel("🎮 打开操控");
          Button.onClick(function () {
            router.pushUrl({
              "url": "pages/JoystickPage"
            });
          });
          Button.height(56);
          Button.width(220);
          Button.backgroundColor("#007DFF");
          Button.fontColor("#FFFFFF");
          Button.borderRadius(16);
          Button.fontSize(18);
          Button.fontWeight(FontWeight.Bold);
        }, Button);
        Button.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Blank.create();
        }, Blank);
        Blank.pop();
        Column.pop();
      });
      TabContent.tabBar({
        "builder": function () {
          local_1_0.TabBarItem("󰖯", "操控", 3);
        }
      });
    }, TabContent);
    TabContent.pop();
    HdsTabs.pop();
    HdsNavigation.pop();
    Stack.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new LdpFlyLink(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/LDP_FLY_LINK",
  "pageFullPath": "entry/src/main/ets/pages/LDP_FLY_LINK",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
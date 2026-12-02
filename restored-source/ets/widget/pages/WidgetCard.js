/*
* class name:L&entry/src/main/ets/widget/pages/WidgetCard&;
* Source code created from a .abc file.
*/
let v0;
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
v0 = class WidgetCard extends ViewPU {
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
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {}
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {}
  aboutToBeDeleted() {
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  initialRender() {
    let local_0_0 = this;
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.backgroundColor("#0a0a0a");
      Column.borderRadius(16);
    }, Column);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.padding({
        "left": 16,
        "right": 16,
        "top": 16
      });
    }, Row);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Image.create({
        "id": 16777362,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Image.width(24);
      Image.height(24);
      Image.borderRadius(4);
    }, Image);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("LDP FLY EFB");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Medium);
      Text.fontColor("#ffffff");
      Text.layoutWeight(1);
      Text.margin({
        "left": 8
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Blank.create();
      Blank.layoutWeight(1);
    }, Blank);
    Blank.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("启动应用");
      Button.onClick(function () {
        postCardAction(local_0_0, {
          "action": "router",
          "abilityName": "EntryAbility"
        });
      });
      Button.backgroundColor("#1e1e1e");
      Button.borderRadius(12);
      Button.width("80%");
      Button.height(44);
      Button.fontSize(16);
      Button.fontColor("#ffffff");
      Button.margin({
        "bottom": 24
      });
      Button.borderWidth(1);
      Button.borderColor("#333333");
    }, Button);
    Button.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.padding({
        "left": 16,
        "right": 16,
        "bottom": 12
      });
    }, Row);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("HarmonyOS 版");
      Text.fontSize(10);
      Text.fontColor("#666666");
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("HMOS 6.0");
      Text.fontSize(10);
      Text.fontColor("#666666");
    }, Text);
    Text.pop();
    Row.pop();
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
  static getEntryName() {
    return "WidgetCard";
  }
};
ViewStackProcessor.StartGetAccessRecordingFor(ViewStackProcessor.AllocateNewElmetIdForNextComponent());
v0 = new v0(undefined, {});
loadEtsCard(v0, "com.example.ldpflyefb/entry/ets/widget/pages/WidgetCard");
ViewStackProcessor.StopGetAccessRecording();
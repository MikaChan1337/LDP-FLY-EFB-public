/*
* class name:L&entry/src/main/ets/components/modules/KnockShareGuideIcon&;
* Source code created from a .abc file.
*/
let local_0_0;
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
local_0_0 = 34;
export default class KnockShareGuideIcon extends ViewPU {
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
    v0.__logoImageState = new ObservedPropertySimplePU(AnimationStatus.Initial, v0, "logoImageState");
    v0.logoImages = [];
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.logoImageState !== undefined) {
      this.logoImageState = p0.logoImageState;
    }
    if (p0.logoImages !== undefined) {
      this.logoImages = p0.logoImages;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__logoImageState.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__logoImageState.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get logoImageState() {
    return this.__logoImageState.get();
  }
  set logoImageState(p0) {
    this.__logoImageState.set(p0);
  }
  aboutToAppear() {
    let v2;
    for (v2 = 0; v2 < 63; v2 += 1) {
      this.logoImages.push({
        "src": {
          "id": -1,
          "type": 30000,
          "params": ["knock_share_guide/knock_share_guide_icon_" + (v2 + 1) + ".png"],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "duration": local_0_0
      });
    }
    this.logoImageState = AnimationStatus.Running;
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.justifyContent(FlexAlign.Center);
      Column.width(72);
      Column.height(72);
      Column.borderRadius(18);
      Column.linearGradient({
        "direction": GradientDirection.Bottom,
        "colors": [["#4C99F3", 0], ["#3778EF", 1]]
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ImageAnimator.create();
      ImageAnimator.images(local_1_0.logoImages);
      ImageAnimator.state(AnimationStatus.Running);
      ImageAnimator.iterations(-1);
      ImageAnimator.width(48);
      ImageAnimator.height(48);
    }, ImageAnimator);
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
/*
* class name:L&entry/src/main/ets/pages/time&;
* Source code created from a .abc file.
*/
import { NTPClient } from "@normalized:N&&&entry/src/main/ets/utils/NTPClient&";
import uiMaterial from "@ohos:arkui.uiMaterial";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class TimePage extends ViewPU {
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
    v1.__beijingTime = new ObservedPropertySimplePU("获取中...", v1, "beijingTime");
    v1.__beijingTimeMs = new ObservedPropertySimplePU("获取中...", v1, "beijingTimeMs");
    v1.__showMilliseconds = new ObservedPropertySimplePU(true, v1, "showMilliseconds");
    v1.__timeInterval = new ObservedPropertySimplePU(100, v1, "timeInterval");
    v1.__scaleAnimation = new ObservedPropertySimplePU(1, v1, "scaleAnimation");
    v1.timer = 0;
    v1.setInitiallyProvidedValue(p1);
    v1.finalizeConstruction();
    return v1;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.beijingTime !== undefined) {
      this.beijingTime = p0.beijingTime;
    }
    if (p0.beijingTimeMs !== undefined) {
      this.beijingTimeMs = p0.beijingTimeMs;
    }
    if (p0.showMilliseconds !== undefined) {
      this.showMilliseconds = p0.showMilliseconds;
    }
    if (p0.timeInterval !== undefined) {
      this.timeInterval = p0.timeInterval;
    }
    if (p0.scaleAnimation !== undefined) {
      this.scaleAnimation = p0.scaleAnimation;
    }
    if (p0.timer !== undefined) {
      this.timer = p0.timer;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__beijingTime.purgeDependencyOnElmtId(p0);
    this.__beijingTimeMs.purgeDependencyOnElmtId(p0);
    this.__showMilliseconds.purgeDependencyOnElmtId(p0);
    this.__timeInterval.purgeDependencyOnElmtId(p0);
    this.__scaleAnimation.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__beijingTime.aboutToBeDeleted();
    this.__beijingTimeMs.aboutToBeDeleted();
    this.__showMilliseconds.aboutToBeDeleted();
    this.__timeInterval.aboutToBeDeleted();
    this.__scaleAnimation.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get beijingTime() {
    return this.__beijingTime.get();
  }
  set beijingTime(p0) {
    this.__beijingTime.set(p0);
  }
  get beijingTimeMs() {
    return this.__beijingTimeMs.get();
  }
  set beijingTimeMs(p0) {
    this.__beijingTimeMs.set(p0);
  }
  get showMilliseconds() {
    return this.__showMilliseconds.get();
  }
  set showMilliseconds(p0) {
    this.__showMilliseconds.set(p0);
  }
  get timeInterval() {
    return this.__timeInterval.get();
  }
  set timeInterval(p0) {
    this.__timeInterval.set(p0);
  }
  get scaleAnimation() {
    return this.__scaleAnimation.get();
  }
  set scaleAnimation(p0) {
    this.__scaleAnimation.set(p0);
  }
  static getEntryName() {
    return "TimePage";
  }
  aboutToAppear() {
    this.fetchBeijingTime();
    this.startTimer();
  }
  aboutToDisappear() {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }
  async fetchBeijingTime() {
    let v0, v3, v4 /*NTPClient*/;
    try {
      v0 = await new NTPClient("ntp.ntsc.ac.cn").getTimeOffset();
      v4 = new Date(Date.now() + v0);
      if (this.showMilliseconds) {
        this.beijingTimeMs = this.formatDateTimeWithMs(v4);
      } else {
        this.beijingTime = this.formatDateTime(v4);
      }
    } catch (catchAcc) {
      console.error("获取网络时间失败:", catchAcc);
      v3 = new Date();
      if (this.showMilliseconds) {
        this.beijingTimeMs = this.formatDateTimeWithMs(v3);
      } else {
        this.beijingTime = this.formatDateTime(v3);
      }
    }
    return undefined;
  }
  formatDateTimeWithMs(p0) {
    return "" + p0.getFullYear() + "年" + String(p0.getMonth() + 1).padStart(2, "0") + "月" + String(p0.getDate()).padStart(2, "0") + "日\n" + String(p0.getHours()).padStart(2, "0") + ":" + String(p0.getMinutes()).padStart(2, "0") + ":" + String(p0.getSeconds()).padStart(2, "0") + "." + String(p0.getMilliseconds()).padStart(3, "0") + "";
  }
  formatDateTime(p0) {
    return "" + p0.getFullYear() + "年" + String(p0.getMonth() + 1).padStart(2, "0") + "月" + String(p0.getDate()).padStart(2, "0") + "日\n" + String(p0.getHours()).padStart(2, "0") + ":" + String(p0.getMinutes()).padStart(2, "0") + ":" + String(p0.getSeconds()).padStart(2, "0") + "";
  }
  startTimer() {
    let local_1_0 = this;
    local_1_0.timer = setInterval(function () {
      if (local_1_0.showMilliseconds) {
        local_1_0.beijingTimeMs = local_1_0.formatDateTimeWithMs(new Date());
        local_1_0.scaleAnimation = 1.05;
        setTimeout(function () {
          local_1_0.scaleAnimation = 1;
        }, 100);
      } else {
        local_1_0.beijingTime = local_1_0.formatDateTime(new Date());
        local_1_0.scaleAnimation = 1.05;
        setTimeout(function () {
          local_1_0.scaleAnimation = 1;
        }, 100);
      }
    }, local_1_0.timeInterval);
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
      Column.backgroundColor("#000000");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("90%");
      Column.margin({
        "top": 30
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.showMilliseconds ? local_1_0.beijingTimeMs : local_1_0.beijingTime);
      globalThis.Context.animation({
        "duration": 100,
        "curve": Curve.Ease,
        "delay": 0
      });
      Text.fontSize(100);
      Text.fontWeight(FontWeight.Bold);
      Text.textAlign(TextAlign.Center);
      Text.width("100%");
      Text.height(250);
      Text.padding({
        "top": 20,
        "bottom": 20
      });
      Text.fontColor("#ffffff");
      Text.transform({
        "scaleX": local_1_0.scaleAnimation,
        "scaleY": local_1_0.scaleAnimation
      });
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("北京时间");
      Text.fontSize(24);
      Text.fontColor("#ffffff");
      Text.margin({
        "top": 40
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("与国家授时中心同步");
      Text.fontSize(18);
      Text.fontColor("#cccccc");
      Text.margin({
        "top": 15
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Toggle.create({
        "type": ToggleType.Switch
      });
      Toggle.margin({
        "top": 40
      });
      Toggle.systemMaterial(new uiMaterial.Material());
      Toggle.onChange(function (p0) {
        local_1_0.showMilliseconds = p0;
        if (local_1_0.timer) {
          clearInterval(local_1_0.timer);
        }
        local_1_0.startTimer();
      });
    }, Toggle);
    Toggle.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.showMilliseconds ? "毫秒显示已开启" : "毫秒显示已关闭");
      Text.fontSize(18);
      Text.fontColor("#ffffff");
      Text.margin({
        "top": 15
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("刷新网络时间");
      Button.margin({
        "top": 40
      });
      Button.width("60%");
      Button.height(50);
      Button.backgroundColor("#333333");
      Button.fontColor("#ffffff");
      Button.fontSize(18);
      Button.borderRadius(25);
      Button.onClick(function () {
        local_1_0.fetchBeijingTime();
      });
    }, Button);
    Button.pop();
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new TimePage(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/time",
  "pageFullPath": "entry/src/main/ets/pages/time",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
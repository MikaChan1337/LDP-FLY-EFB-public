/*
* class name:L&entry/src/main/ets/pages/eaip&;
* Source code created from a .abc file.
*/
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import hilog from "@ohos:hilog";
import webview from "@ohos:web.webview";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class EaipPage extends ViewPU {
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
    v0.__webUrl = new ObservedPropertySimplePU("https://eaip.ldpfly.cn/", v0, "webUrl");
    v0.__progress = new ObservedPropertySimplePU(0, v0, "progress");
    v0.logTag = "EaipPage";
    v0.domainId = 0;
    v0.controller = new webview.WebviewController();
    v0.__customMaterialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.EXQUISITE, v0, "customMaterialLevel");
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.webUrl !== undefined) {
      this.webUrl = p0.webUrl;
    }
    if (p0.progress !== undefined) {
      this.progress = p0.progress;
    }
    if (p0.logTag !== undefined) {
      this.logTag = p0.logTag;
    }
    if (p0.domainId !== undefined) {
      this.domainId = p0.domainId;
    }
    if (p0.controller !== undefined) {
      this.controller = p0.controller;
    }
    if (p0.customMaterialLevel !== undefined) {
      this.customMaterialLevel = p0.customMaterialLevel;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__webUrl.purgeDependencyOnElmtId(p0);
    this.__progress.purgeDependencyOnElmtId(p0);
    this.__customMaterialLevel.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__webUrl.aboutToBeDeleted();
    this.__progress.aboutToBeDeleted();
    this.__customMaterialLevel.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get webUrl() {
    return this.__webUrl.get();
  }
  set webUrl(p0) {
    this.__webUrl.set(p0);
  }
  get progress() {
    return this.__progress.get();
  }
  set progress(p0) {
    this.__progress.set(p0);
  }
  get customMaterialLevel() {
    return this.__customMaterialLevel.get();
  }
  set customMaterialLevel(p0) {
    this.__customMaterialLevel.set(p0);
  }
  static getEntryName() {
    return "EaipPage";
  }
  aboutToAppear() {
    let v0 /*hilog*/;
    hilog.info(this.domainId, this.logTag, "aboutToAppear");
    if (hdsMaterial.getSystemMaterialTypes().indexOf(hdsMaterial.MaterialType.IMMERSIVE) < 0) {
      this.customMaterialLevel = hdsMaterial.MaterialLevel.SMOOTH;
    }
    v0 = this.getUIContext().getRouter().getParams();
    if (v0 && v0.url) {
      this.webUrl = v0.url;
    }
    hilog.info(this.domainId, this.logTag, "webUrl: " + this.webUrl + "");
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.height(56);
      Row.padding({
        "left": 16,
        "right": 16
      });
      Row.justifyContent(FlexAlign.Start);
      Row.hitTestBehavior(HitTestMode.None);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithChild({
        "type": ButtonType.Normal
      });
      Button.backgroundColor({
        "id": 125829510,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.borderRadius(20);
      Button.width(40);
      Button.height(40);
      Button.onClick(function () {
        local_1_0.getUIContext().getRouter().back();
      });
    }, Button);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Image.create({
        "id": 125830859,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Image.backgroundColor(Color.Transparent);
      Image.borderRadius(20);
      Image.width(24);
      Image.height(24);
      Image.draggable(false);
      Image.autoResize(false);
      Image.focusable(true);
      Image.fillColor({
        "id": 125829402,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Image.matchTextDirection(true);
    }, Image);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("EAIP");
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.margin({
        "left": 12
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Progress.create({
        "value": local_1_0.progress,
        "type": ProgressType.Linear
      });
      Progress.width("100%");
      Progress.visibility(local_1_0.progress <= 99 ? Visibility.Visible : Visibility.None);
    }, Progress);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Web.create({
        "src": local_1_0.webUrl,
        "controller": local_1_0.controller
      });
      Web.width("100%");
      Web.layoutWeight(1);
      Web.backgroundColor(Color.Transparent);
      Web.javaScriptAccess(true);
      Web.domStorageAccess(true);
      Web.databaseAccess(true);
      Web.onProgressChange(function (p0) {
        hilog.info(local_1_0.domainId, local_1_0.logTag, "onProgressChange: ", p0 ? p0.newProgress : -1);
        local_1_0.progress = p0 ? p0.newProgress : 0;
      });
      Web.darkMode(WebDarkMode.Auto);
      Web.forceDarkAccess(true);
      Web.onLoadIntercept(function (p0) {
        hilog.info(local_1_0.domainId, local_1_0.logTag, "onLoadIntercept");
        return false;
      });
      Web.onErrorReceive(function (p0) {
        let acc;
        if (p0) {
          acc = p0 == null ? undefined : p0.error === null || p0.error === undefined ? undefined : p0.error.getErrorInfo();
          acc = "onErrorReceive,errorInfo: " + acc;
          hilog.error(local_1_0.domainId, local_1_0.logTag, acc + "");
        }
      });
      Web.onPageEnd(function (p0) {
        hilog.info(local_1_0.domainId, local_1_0.logTag, "onPageEnd, url: " + p0?.url + "");
      });
    }, Web);
    Column.pop();
  }
  aboutToDisappear() {
    hilog.info(this.domainId, this.logTag, "aboutToDisappear");
    try {
      this.controller.stop();
    } catch (catchAcc) {
      hilog.info(this.domainId, this.logTag, "ErrorCode: " + catchAcc.code + ", Message: " + catchAcc.message + "");
    }
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new EaipPage(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/eaip",
  "pageFullPath": "entry/src/main/ets/pages/eaip",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
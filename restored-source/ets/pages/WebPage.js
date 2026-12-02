/*
* class name:L&entry/src/main/ets/pages/WebPage&;
* Source code created from a .abc file.
*/
import hilog from "@ohos:hilog";
import webview from "@ohos:web.webview";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class WebPage extends ViewPU {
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
    v0.__webUrl = new ObservedPropertySimplePU("", v0, "webUrl");
    v0.__progress = new ObservedPropertySimplePU(0, v0, "progress");
    v0.logTag = "WebPage";
    v0.domainId = 0;
    v0.controller = new webview.WebviewController();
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
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__webUrl.purgeDependencyOnElmtId(p0);
    this.__progress.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__webUrl.aboutToBeDeleted();
    this.__progress.aboutToBeDeleted();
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
  static getEntryName() {
    return "WebPage";
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.alignItems(HorizontalAlign.Start);
      Column.padding({
        "left": 12,
        "right": 12,
        "bottom": 60
      });
      Column.width("100%");
      Column.height("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.height(56);
      Column.width("100%");
      Column.justifyContent(FlexAlign.Center);
      Column.margin({
        "top": 36,
        "left": 16
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithChild({
        "type": ButtonType.Normal
      });
      Button.alignSelf(ItemAlign.Start);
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
    Column.pop();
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
        "src": local_1_0.webUrl ?? "",
        "controller": local_1_0.controller
      });
      Web.backgroundColor(Color.Transparent);
      Web.margin({
        "bottom": 60
      });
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
    }, Web);
    Column.pop();
  }
  aboutToAppear() {
    hilog.info(0, "testTag", "aboutToAppear");
    this.webUrl = this.getUIContext().getRouter().getParams().url ?? "";
    hilog.info(0, "testTag", "webUrl: " + this.webUrl + "");
  }
  aboutToDisappear() {
    hilog.info(0, "testTag", "aboutToDisappear");
    if (this.webUrl) {
      try {
        this.controller.stop();
      } catch (catchAcc) {
        hilog.info(0, "testTag", "ErrorCode: " + catchAcc.code + ",  Message: " + catchAcc.message + "");
      }
    }
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new WebPage(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/WebPage",
  "pageFullPath": "entry/src/main/ets/pages/WebPage",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
/*
* class name:L&entry/src/main/ets/pages/AirMap&;
* Source code created from a .abc file.
*/
import { HdsNavigation } from "@hms:hds.hdsBaseComponent";
import { HdsNavigationTitleMode } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import webview from "@ohos:web.webview";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class MapPage extends ViewPU {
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
    v0.webController = new webview.WebviewController();
    v0.scrollerForScroll = new Scroller();
    v0.__progressIndex = new ObservedPropertySimplePU(0, v0, "progressIndex");
    v0.__isLoading = new ObservedPropertySimplePU(true, v0, "isLoading");
    v0.__isInfoSheetShow = new ObservedPropertySimplePU(false, v0, "isInfoSheetShow");
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.webController !== undefined) {
      this.webController = p0.webController;
    }
    if (p0.scrollerForScroll !== undefined) {
      this.scrollerForScroll = p0.scrollerForScroll;
    }
    if (p0.progressIndex !== undefined) {
      this.progressIndex = p0.progressIndex;
    }
    if (p0.isLoading !== undefined) {
      this.isLoading = p0.isLoading;
    }
    if (p0.isInfoSheetShow !== undefined) {
      this.isInfoSheetShow = p0.isInfoSheetShow;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__progressIndex.purgeDependencyOnElmtId(p0);
    this.__isLoading.purgeDependencyOnElmtId(p0);
    this.__isInfoSheetShow.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__progressIndex.aboutToBeDeleted();
    this.__isLoading.aboutToBeDeleted();
    this.__isInfoSheetShow.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get progressIndex() {
    return this.__progressIndex.get();
  }
  set progressIndex(p0) {
    this.__progressIndex.set(p0);
  }
  get isLoading() {
    return this.__isLoading.get();
  }
  set isLoading(p0) {
    this.__isLoading.set(p0);
  }
  get isInfoSheetShow() {
    return this.__isInfoSheetShow.get();
  }
  set isInfoSheetShow(p0) {
    this.__isInfoSheetShow.set(p0);
  }
  static getEntryName() {
    return "MapPage";
  }
  aboutToAppear() {
    webview.WebviewController.setWebDebuggingAccess(true);
  }
  InfoSheetBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.backgroundColor({
        "id": 125829507,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.borderRadius({
        "topLeft": 16,
        "topRight": 16
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("关于地图");
      Text.fontSize(20);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.margin({
        "top": 20,
        "bottom": 16
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Divider.create();
      Divider.color({
        "id": 125829159,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Divider.width("90%");
      Divider.margin({
        "bottom": 16
      });
    }, Divider);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("90%");
      Row.margin({
        "bottom": 12
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("航空数据来源：");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Medium);
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("30%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("70%");
      Column.alignItems(HorizontalAlign.End);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("中航材导航技术（北京）有限公司");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125829216,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
      Text.textAlign(TextAlign.End);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("© China Aviation Navigation Data Co.");
      Text.fontSize(12);
      Text.fontColor({
        "id": 125829222,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
      Text.textAlign(TextAlign.End);
      Text.margin({
        "top": 2
      });
    }, Text);
    Text.pop();
    Column.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("90%");
      Row.margin({
        "bottom": 12
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("更新日期：");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Medium);
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("30%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("由中航材导航技术（北京）有限公司定期更新");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125829216,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("70%");
      Text.textAlign(TextAlign.End);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("90%");
      Row.margin({
        "bottom": 12
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("地图数据：");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Medium);
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("30%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("70%");
      Column.alignItems(HorizontalAlign.End);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("Esri 卫星影像");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125829216,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
      Text.textAlign(TextAlign.End);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("© OpenStreetMap 贡献者");
      Text.fontSize(12);
      Text.fontColor({
        "id": 125829222,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
      Text.textAlign(TextAlign.End);
      Text.margin({
        "top": 2
      });
    }, Text);
    Text.pop();
    Column.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("本系统基于 坤舆航图 SDK 开发，提供航空地图查看功能。数据仅供参考，实际飞行请以官方发布为准。");
      Text.fontSize(12);
      Text.fontColor({
        "id": 125829222,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("90%");
      Text.margin({
        "top": 16,
        "bottom": 20
      });
      Text.textAlign(TextAlign.Center);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("关 闭");
      Button.width("80%");
      Button.height(40);
      Button.fontSize(16);
      Button.backgroundColor({
        "id": 125829510,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.borderRadius(20);
      Button.margin({
        "bottom": 20
      });
      Button.onClick(function () {
        local_1_0.isInfoSheetShow = false;
      });
    }, Button);
    Button.pop();
    Column.pop();
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Stack.create();
      Stack.height("100%");
      Stack.width("100%");
      Stack.bindSheet({
        "value": local_1_0.isInfoSheetShow,
        "changeEvent": function (p0) {
          local_1_0.isInfoSheetShow = p0;
        }
      }, {
        "builder": function () {
          local_1_0.InfoSheetBuilder();
        }
      }, {
        "preferType": SheetType.CENTER,
        "height": 480,
        "backgroundColor": {
          "id": 125829507,
          "type": 10001,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "showClose": true,
        "onWillDisappear": function () {
          console.info("信息面板关闭");
        }
      });
    }, Stack);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*HdsNavigationTitleMode*/, v3, v4, v5 /*hdsMaterial*/, v6;
      HdsNavigation.create(new NavPathStack(), {
        "moduleName": "entry",
        "pagePath": "entry/src/main/ets/pages/AirMap",
        "isUserCreateStack": false
      });
      HdsNavigation.mode(NavigationMode.Stack);
      v2 = {
        "content": null,
        "style": null,
        "avoidLayoutSafeArea": false,
        "enableComponentSafeArea": false
      };
      v3 = {
        "title": {
          "mainTitle": "航空地图"
        },
        "menu": null
      };
      v4 = {
        "value": null
      };
      v5 = [];
      v6 = {
        "content": {
          "icon": {
            "id": 125831714,
            "type": 40000,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "label": "菜单",
          "action": function () {
            local_1_0.webController.runJavaScript("window.togglePanel && window.togglePanel();");
            console.info("侧边栏");
          }
        }
      };
      v5[0] = v6;
      v5[1] = {
        "content": {
          "icon": {
            "id": 125831551,
            "type": 40000,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "label": "刷新",
          "action": function () {
            local_1_0.webController.refresh();
            console.info("刷新地图");
          }
        }
      };
      v5[2] = {
        "content": {
          "icon": {
            "id": 125832646,
            "type": 40000,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "label": "关于",
          "action": function () {
            local_1_0.isInfoSheetShow = true;
            console.info("打开关于页面");
          }
        }
      };
      v4.value = v5;
      v3.menu = v4;
      v2.content = v3;
      v2.style = {
        "scrollEffectOpts": {
          "enableScrollEffect": false,
          "scrollEffectType": ScrollEffectType.GRADIENT_BLUR
        },
        "systemMaterialEffect": {
          "materialType": hdsMaterial.MaterialType.ADAPTIVE,
          "materialLevel": hdsMaterial.MaterialLevel.ADAPTIVE
        }
      };
      HdsNavigation.titleBar(v2);
      HdsNavigation.bindToScrollable([local_1_0.scrollerForScroll]);
      HdsNavigation.hideBackButton(false);
      HdsNavigation.titleMode(HdsNavigationTitleMode.MINI);
      HdsNavigation.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP, LayoutSafeAreaEdge.BOTTOM]);
    }, HdsNavigation);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Web.create({
        "src": "https://map.ldpfly.cn/?harmony=1",
        "controller": local_1_0.webController
      });
      Web.javaScriptAccess(true);
      Web.domStorageAccess(true);
      Web.zoomAccess(true);
      Web.width("100%");
      Web.height("100%");
      Web.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
      Web.onProgressChange(function (p0) {
        if (p0) {
          local_1_0.progressIndex = p0.newProgress;
          if (p0.newProgress === 100) {
            local_1_0.isLoading = false;
          } else {
            local_1_0.isLoading = true;
          }
        }
      });
      Web.onPageEnd(function () {
        local_1_0.isLoading = false;
        local_1_0.progressIndex = 100;
      });
      Web.onErrorReceive(function (p0) {
        console.error("加载错误: " + p0.error.getErrorInfo() + "");
        local_1_0.isLoading = false;
      });
    }, Web);
    HdsNavigation.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isLoading && local_1_0.progressIndex < 100) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.height("100%");
            Column.backgroundColor("rgba(0,0,0,0.85)");
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.position({
              "top": 0,
              "left": 0
            });
            Column.zIndex(999);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            LoadingProgress.create();
            LoadingProgress.width(60);
            LoadingProgress.height(60);
            LoadingProgress.color("#00ff99");
          }, LoadingProgress);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("" + local_1_0.progressIndex + "%");
            Text.fontSize(18);
            Text.fontColor("#00ff99");
            Text.fontWeight(FontWeight.Bold);
            Text.margin({
              "top": 12
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("加载地图中...");
            Text.fontSize(14);
            Text.fontColor("rgba(255,255,255,0.7)");
            Text.margin({
              "top": 8
            });
          }, Text);
          Text.pop();
          Column.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Stack.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new MapPage(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/AirMap",
  "pageFullPath": "entry/src/main/ets/pages/AirMap",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
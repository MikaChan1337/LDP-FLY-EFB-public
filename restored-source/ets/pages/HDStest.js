/*
* class name:L&entry/src/main/ets/pages/HDStest&;
* Source code created from a .abc file.
*/
import { BreakpointSystem } from "@normalized:N&&&entry/src/main/ets/utils/BreakpointSystem&";
import { BreakpointTypeEnum } from "@normalized:N&&&entry/src/main/ets/utils/BreakpointSystem&";
import { HdsNavigation } from "@hms:hds.hdsBaseComponent";
import { HdsNavigationTitleMode } from "@hms:hds.hdsBaseComponent";
import { HdsTabs } from "@hms:hds.hdsBaseComponent";
import { HdsTabsController } from "@hms:hds.hdsBaseComponent";
import { MapComponent } from "@bundle:com.huawei.hms.mapservice.kit/mapLibrary/ets/MapComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import mapCommon from "@bundle:com.huawei.hms.mapservice.kit/mapLibrary/ets/mapCommon";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class Index extends ViewPU {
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
    v0.TAG = "Index";
    v0.__message = new ObservedPropertySimplePU("LDP FLY EFB", v0, "message");
    v0.__subTitle = new ObservedPropertySimplePU("HarmonyOS 6", v0, "subTitle");
    v0.__currentIndex = new ObservedPropertySimplePU(0, v0, "currentIndex");
    v0.__currentBreakpoint = v0.createStorageProp("currentBreakpoint", BreakpointTypeEnum.SM, "currentBreakpoint");
    v0.mapOptions = undefined;
    v0.callback = undefined;
    v0.mapController = undefined;
    v0.hdsTabsController = new HdsTabsController();
    v0.breakpointSystem = new BreakpointSystem();
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.TAG !== undefined) {
      this.TAG = p0.TAG;
    }
    if (p0.message !== undefined) {
      this.message = p0.message;
    }
    if (p0.subTitle !== undefined) {
      this.subTitle = p0.subTitle;
    }
    if (p0.currentIndex !== undefined) {
      this.currentIndex = p0.currentIndex;
    }
    if (p0.mapOptions !== undefined) {
      this.mapOptions = p0.mapOptions;
    }
    if (p0.callback !== undefined) {
      this.callback = p0.callback;
    }
    if (p0.mapController !== undefined) {
      this.mapController = p0.mapController;
    }
    if (p0.hdsTabsController !== undefined) {
      this.hdsTabsController = p0.hdsTabsController;
    }
    if (p0.breakpointSystem !== undefined) {
      this.breakpointSystem = p0.breakpointSystem;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__message.purgeDependencyOnElmtId(p0);
    this.__subTitle.purgeDependencyOnElmtId(p0);
    this.__currentIndex.purgeDependencyOnElmtId(p0);
    this.__currentBreakpoint.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__message.aboutToBeDeleted();
    this.__subTitle.aboutToBeDeleted();
    this.__currentIndex.aboutToBeDeleted();
    this.__currentBreakpoint.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get message() {
    return this.__message.get();
  }
  set message(p0) {
    this.__message.set(p0);
  }
  get subTitle() {
    return this.__subTitle.get();
  }
  set subTitle(p0) {
    this.__subTitle.set(p0);
  }
  get currentIndex() {
    return this.__currentIndex.get();
  }
  set currentIndex(p0) {
    this.__currentIndex.set(p0);
  }
  get currentBreakpoint() {
    return this.__currentBreakpoint.get();
  }
  set currentBreakpoint(p0) {
    this.__currentBreakpoint.set(p0);
  }
  static getEntryName() {
    return "Index";
  }
  aboutToAppear() {
    let local_1_0 = this;
    local_1_0.breakpointSystem.register();
    local_1_0.mapOptions = {
      "position": {
        "target": {
          "latitude": 39.9,
          "longitude": 116.4
        },
        "zoom": 10
      },
      "sphereEnabled": true,
      "myLocationControlsEnabled": true,
      "dayNightMode": mapCommon.DayNightMode.AUTO
    };
    local_1_0.callback = async function (p0, p1) {
      if (!p0) {
        local_1_0.mapController = p1;
        local_1_0.mapController.setZoomControlsEnabled(false);
        local_1_0.mapController.setMyLocationEnabled(false);
        local_1_0.mapController.setLogoAlignment(mapCommon.LogoAlignment.BOTTOM_START);
        local_1_0.mapController.setLogoPadding({
          "left": 70,
          "bottom": 20
        });
        local_1_0.mapController.setCompassPosition({
          "positionX": 20,
          "positionY": 400
        });
        console.info(local_1_0.TAG, "Map loaded successfully");
      } else {
        console.error(local_1_0.TAG, "Failed to initialize the map, code is：" + p0.code + ", message is " + p0.message + "");
      }
      return undefined;
    };
  }
  aboutToDisappear() {
    this.breakpointSystem.unregister();
  }
  onPageShow() {
    if (this.mapController) {
      this.mapController.show();
    }
  }
  onPageHide() {
    if (this.mapController) {
      this.mapController.hide();
    }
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
        "curve": Curve.EaseInOut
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
        "curve": Curve.EaseInOut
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
        "curve": Curve.EaseInOut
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
        "curve": Curve.EaseInOut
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
      Column.create();
      Column.width("100%");
      Column.height("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Stack.create();
      Stack.width("100%");
      Stack.height("100%");
    }, Stack);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      HdsNavigation.create(new NavPathStack(), {
        "moduleName": "entry",
        "pagePath": "entry/src/main/ets/pages/HDStest",
        "isUserCreateStack": false
      });
      HdsNavigation.mode(NavigationMode.Stack);
      HdsNavigation.titleBar({
        "content": {
          "title": {
            "mainTitle": local_1_0.message,
            "subTitle": local_1_0.subTitle
          }
        },
        "style": {
          "scrollEffectOpts": {
            "enableScrollEffect": false,
            "scrollEffectType": ScrollEffectType.GRADIENT_BLUR
          },
          "systemMaterialEffect": {
            "materialType": hdsMaterial.MaterialType.ADAPTIVE,
            "materialLevel": hdsMaterial.MaterialLevel.ADAPTIVE
          }
        },
        "avoidLayoutSafeArea": false,
        "enableComponentSafeArea": false
      });
      HdsNavigation.hideBackButton(true);
      HdsNavigation.titleMode(HdsNavigationTitleMode.MINI);
      HdsNavigation.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP, LayoutSafeAreaEdge.BOTTOM]);
      HdsNavigation.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
    }, HdsNavigation);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      HdsTabs.create({
        "controller": local_1_0.hdsTabsController
      });
      HdsTabs.barPosition(BarPosition.End);
      HdsTabs.vertical(false);
      HdsTabs.barOverlap(true);
      HdsTabs.scrollable(false);
      HdsTabs.animationDuration(200);
      HdsTabs.onChange(function (p0) {
        local_1_0.currentIndex = p0;
      });
      HdsTabs.barFloatingStyle({
        "barWidth": {
          "smallWidth": 360,
          "mediumWidth": 440,
          "largeWidth": 560
        },
        "barBottomMargin": 28,
        "gradientMask": {
          "maskColor": "#00000000",
          "maskHeight": 92
        },
        "systemMaterialEffect": {
          "materialType": hdsMaterial.MaterialType.ADAPTIVE,
          "materialLevel": hdsMaterial.MaterialLevel.ADAPTIVE
        }
      });
      HdsTabs.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
    }, HdsTabs);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TabContent.create(function () {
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
              "mapCallback": local_1_0.callback
            }, undefined, p0, function () {}, {
              "page": "entry/src/main/ets/pages/HDStest.ets",
              "line": 148,
              "col": 15
            });
            ViewPU.create(v0);
            v0.paramsGenerator_ = function () {
              return {
                "mapOptions": local_1_0.mapOptions,
                "mapCallback": local_1_0.callback
              };
            };
          } else {
            local_1_0.updateStateVarsOfChildByElmtId(p0, {});
          }
        }, {
          "name": "MapComponent"
        });
        __Common__.pop();
      });
      TabContent.tabBar({
        "builder": function () {
          local_1_0.TabBarItem("󰇀", "地图", 0);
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
          Column.backgroundColor("#f5f5f5");
        }, Column);
        Column.pop();
      });
      TabContent.tabBar({
        "builder": function () {
          local_1_0.TabBarItem("󰊔", "气象", 1);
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
          Column.backgroundColor("#f5f5f5");
        }, Column);
        Column.pop();
      });
      TabContent.tabBar({
        "builder": function () {
          local_1_0.TabBarItem("󰖯", "飞行", 2);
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
          Column.backgroundColor("#f5f5f5");
        }, Column);
        Column.pop();
      });
      TabContent.tabBar({
        "builder": function () {
          local_1_0.TabBarItem("󰃄", "更多", 3);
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
          Column.backgroundColor("#f5f5f5");
        }, Column);
        Column.pop();
      });
      TabContent.tabBar({
        "builder": function () {
          local_1_0.TabBarItem("󰋽", "设置", 4);
        }
      });
    }, TabContent);
    TabContent.pop();
    HdsTabs.pop();
    HdsNavigation.pop();
    Stack.pop();
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {
    this.__currentBreakpoint.resetSource();
  }
}
registerNamedRoute(function () {
  return new Index(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/HDStest",
  "pageFullPath": "entry/src/main/ets/pages/HDStest",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
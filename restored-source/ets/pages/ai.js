/*
* class name:L&entry/src/main/ets/pages/ai&;
* Source code created from a .abc file.
*/
import { FunctionComponent } from "@bundle:com.huawei.hmsapp.hiai.hsp/agentKitHsp/Index";
import { FunctionController } from "@bundle:com.huawei.hmsapp.hiai.hsp/agentKitHsp/Index";
import hilog from "@ohos:hilog";
import router from "@ohos:router";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
export class AgentExample extends ViewPU {
  constructor(p0, p1, p2, p3, p4, p5) {
    let local_0_0 = this;
    if (p3 === undefined) {
      p3 = -1;
    }
    if (p4 === undefined) {
      p4 = undefined;
    }
    local_0_0 = super(p0, p2, p3, p5);
    if (typeof p4 === "function") {
      local_0_0.paramsGenerator_ = p4;
    }
    local_0_0.controller = new FunctionController();
    local_0_0.agentId = "agentd3cb1c79a8a842cdb386be94c1bd6a68";
    local_0_0.__isDialogOpen = new ObservedPropertySimplePU(false, local_0_0, "isDialogOpen");
    local_0_0.onAgentOpenedCallback = function () {
      hilog.info(1, "AgentExample", "agent dialog opened callback");
      local_0_0.isDialogOpen = true;
    };
    local_0_0.onAgentClosedCallback = function () {
      hilog.info(1, "AgentExample", "agent dialog closed callback");
      local_0_0.isDialogOpen = false;
    };
    local_0_0.setInitiallyProvidedValue(p1);
    local_0_0.finalizeConstruction();
    return local_0_0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.controller !== undefined) {
      this.controller = p0.controller;
    }
    if (p0.agentId !== undefined) {
      this.agentId = p0.agentId;
    }
    if (p0.isDialogOpen !== undefined) {
      this.isDialogOpen = p0.isDialogOpen;
    }
    if (p0.onAgentOpenedCallback !== undefined) {
      this.onAgentOpenedCallback = p0.onAgentOpenedCallback;
    }
    if (p0.onAgentClosedCallback !== undefined) {
      this.onAgentClosedCallback = p0.onAgentClosedCallback;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__isDialogOpen.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__isDialogOpen.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get isDialogOpen() {
    return this.__isDialogOpen.get();
  }
  set isDialogOpen(p0) {
    this.__isDialogOpen.set(p0);
  }
  static getEntryName() {
    return "AgentExample";
  }
  aboutToAppear() {
    this.initListeners();
  }
  initListeners() {
    if (this.controller !== null && this.controller !== undefined) {
      this.controller.on("agentDialogOpened", this.onAgentOpenedCallback);
    }
    if (this.controller !== null && this.controller !== undefined) {
      this.controller.on("agentDialogClosed", this.onAgentClosedCallback);
    }
  }
  aboutToDisappear() {
    if (this.controller !== null && this.controller !== undefined) {
      this.controller.off("agentDialogOpened");
    }
    if (this.controller !== null && this.controller !== undefined) {
      this.controller.off("agentDialogClosed");
    }
  }
  initialRender() {
    let local_0_0 = this;
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Stack.create();
      Stack.width("100%");
      Stack.height("100%");
    }, Stack);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.backgroundColor("#0a0a0a");
    }, Column);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.height(50);
      Row.backgroundColor("#1e1e1e");
      Row.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP]);
    }, Row);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("󰃚");
      Button.fontSize(20);
      Button.fontColor("#007AFF");
      Button.backgroundColor("#00000000");
      Button.onClick(function () {
        router.back();
      });
      Button.margin({
        "left": 10
      });
    }, Button);
    Button.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("LDP FLY 飞行助手");
      Text.fontSize(20);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#ffffff");
      Text.layoutWeight(1);
      Text.textAlign(TextAlign.Center);
    }, Text);
    Text.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("");
      Button.backgroundColor("#00000000");
      Button.width(30);
      Button.height(30);
      Button.margin({
        "right": 10
      });
    }, Button);
    Button.pop();
    Row.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.layoutWeight(1);
    }, Column);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.backgroundColor("#1e1e1e");
      Column.borderRadius(20);
      Column.margin({
        "left": 15,
        "right": 15,
        "top": 15
      });
    }, Column);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Image.create({
        "id": 16777362,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Image.width(80);
      Image.height(80);
      Image.borderRadius(40);
      Image.margin({
        "top": 25
      });
      Image.shadow({
        "radius": 8,
        "color": "#007AFF50",
        "offsetX": 0,
        "offsetY": 3
      });
      Image.objectFit(ImageFit.Contain);
    }, Image);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("LDP FLY 飞行助手");
      Text.fontSize(22);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#ffffff");
      Text.margin({
        "top": 15
      });
    }, Text);
    Text.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("您的智能飞行助手");
      Text.fontSize(14);
      Text.fontColor("#aaaaaa");
      Text.margin({
        "top": 6,
        "bottom": 20
      });
    }, Text);
    Text.pop();
    Column.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Row.create({
        "space": 20
      });
      Row.width("100%");
      Row.justifyContent(FlexAlign.Center);
      Row.margin({
        "bottom": 25
      });
    }, Row);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("󰇘");
      Text.fontSize(22);
      Text.fontColor("#007AFF");
      Text.textAlign(TextAlign.Center);
      Text.width(40);
      Text.height(40);
      Text.borderRadius(20);
      Text.backgroundColor("#007AFF20");
    }, Text);
    Text.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("飞行程序");
      Text.fontSize(12);
      Text.fontColor("#cccccc");
      Text.margin({
        "top": 5
      });
    }, Text);
    Text.pop();
    Column.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("󰖘");
      Text.fontSize(22);
      Text.fontColor("#4CAF50");
      Text.textAlign(TextAlign.Center);
      Text.width(40);
      Text.height(40);
      Text.borderRadius(20);
      Text.backgroundColor("#4CAF5020");
    }, Text);
    Text.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("应急处置");
      Text.fontSize(12);
      Text.fontColor("#cccccc");
      Text.margin({
        "top": 5
      });
    }, Text);
    Text.pop();
    Column.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("󰖭");
      Text.fontSize(22);
      Text.fontColor("#FF9800");
      Text.textAlign(TextAlign.Center);
      Text.width(40);
      Text.height(40);
      Text.borderRadius(20);
      Text.backgroundColor("#FF980020");
    }, Text);
    Text.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("检查单");
      Text.fontSize(12);
      Text.fontColor("#cccccc");
      Text.margin({
        "top": 5
      });
    }, Text);
    Text.pop();
    Column.pop();
    Row.pop();
    Column.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.layoutWeight(1);
      Column.width("100%");
      Column.justifyContent(FlexAlign.Start);
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      __Common__.create();
      __Common__.width("80%");
      __Common__.height(55);
      __Common__.borderRadius(27.5);
      __Common__.backgroundColor("#00000000");
      __Common__.shadow({
        "radius": 8,
        "color": "#007AFF50",
        "offsetX": 0,
        "offsetY": 4
      });
      __Common__.alignSelf(ItemAlign.Start);
      __Common__.margin({
        "top": 30,
        "bottom": 15,
        "left": 40
      });
    }, __Common__);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*FunctionComponent*/;
      if (p1) {
        v0 = new FunctionComponent(local_0_0, {
          "agentId": local_0_0.agentId,
          "onError": function (p0) {
            hilog.info(1, "AgentExample", "err: " + JSON.stringify(p0) + ", message: " + p0.message + "");
          },
          "options": {
            "title": "LDPFLY飞行助手",
            "queryText": "你好",
            "isShowShadow": true
          },
          "controller": local_0_0.controller
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/ai.ets",
          "line": 167,
          "col": 13
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "agentId": local_0_0.agentId,
            "onError": function (p0) {
              hilog.info(1, "AgentExample", "err: " + JSON.stringify(p0) + ", message: " + p0.message + "");
            },
            "options": {
              "title": "LDPFLY飞行助手",
              "queryText": "你好",
              "isShowShadow": true
            },
            "controller": local_0_0.controller
          };
        };
      } else {
        local_0_0.updateStateVarsOfChildByElmtId(p0, {});
      }
    }, {
      "name": "FunctionComponent"
    });
    __Common__.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("点击上方按钮与飞行助手对话");
      Text.fontSize(13);
      Text.fontColor("#888888");
      Text.textAlign(TextAlign.Center);
      Text.margin({
        "bottom": 30
      });
    }, Text);
    Text.pop();
    Column.pop();
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "top": 10,
        "bottom": 10
      });
      Column.backgroundColor("#1e1e1e");
      Column.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.BOTTOM]);
    }, Column);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Divider.create();
      Divider.color("#333333");
      Divider.margin({
        "bottom": 15
      });
    }, Divider);
    local_0_0.observeComponentCreation2(function (p0, p1) {
      Text.create("智能助手基于AI大模型技术，生成内容仅供参考，请自行评估");
      Text.fontSize(12);
      Text.fontColor("#888888");
      Text.textAlign(TextAlign.Center);
      Text.width("90%");
    }, Text);
    Text.pop();
    Column.pop();
    Column.pop();
    Column.pop();
    Stack.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new AgentExample(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/ai",
  "pageFullPath": "entry/src/main/ets/pages/ai",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
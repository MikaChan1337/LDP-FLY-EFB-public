/*
* class name:L&entry/src/main/ets/pages/Zanzhu&;
* Source code created from a .abc file.
*/
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class Zanzhu extends ViewPU {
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
    v0.wechatQrPath = {
      "id": 16777369,
      "type": 20000,
      "params": [],
      "bundleName": "com.example.ldpflyefb",
      "moduleName": "entry"
    };
    v0.alipayQrPath = {
      "id": 16777341,
      "type": 20000,
      "params": [],
      "bundleName": "com.example.ldpflyefb",
      "moduleName": "entry"
    };
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.wechatQrPath !== undefined) {
      this.wechatQrPath = p0.wechatQrPath;
    }
    if (p0.alipayQrPath !== undefined) {
      this.alipayQrPath = p0.alipayQrPath;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {}
  aboutToBeDeleted() {
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  initialRender() {
    this.observeComponentCreation2(function (p0, p1) {
      Scroll.create();
      Scroll.width("100%");
      Scroll.height("100%");
      Scroll.backgroundColor("#f8f9fa");
      Scroll.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
    }, Scroll);
    this.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "top": 10
      });
    }, Column);
    this.observeComponentCreation2(function (p0, p1) {
      Text.create("投喂小鱼干喵~");
      Text.fontSize(28);
      Text.fontWeight(FontWeight.Bold);
      Text.margin({
        "top": 50,
        "bottom": 30
      });
      Text.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP]);
      Text.fontColor("#212121");
    }, Text);
    Text.pop();
    this.observeComponentCreation2(function (p0, p1) {
      Text.create("喵呜~每一条小鱼干都是支持开发的动力喵！");
      Text.fontSize(16);
      Text.fontColor("#666666");
      Text.textAlign(TextAlign.Center);
      Text.margin({
        "bottom": 40
      });
    }, Text);
    Text.pop();
    this.renderPaymentSection.bind(this)("微信", {
      "id": 16777368,
      "type": 20000,
      "params": [],
      "bundleName": "com.example.ldpflyefb",
      "moduleName": "entry"
    }, "#00C80F", this.wechatQrPath, true);
    this.observeComponentCreation2(function (p0, p1) {
      Divider.create();
      Divider.color("#e0e0e0");
      Divider.margin({
        "top": 25,
        "bottom": 25
      });
    }, Divider);
    this.renderPaymentSection.bind(this)("支付宝", {
      "id": 16777340,
      "type": 20000,
      "params": [],
      "bundleName": "com.example.ldpflyefb",
      "moduleName": "entry"
    }, "#00A0E9", this.alipayQrPath, false);
    this.observeComponentCreation2(function (p0, p1) {
      Blank.create();
      Blank.height(40);
    }, Blank);
    Blank.pop();
    Column.pop();
    Scroll.pop();
  }
  renderPaymentSection(p0, p1, p2, p3, p4, p5) {
    let local_1_4 = this;
    let local_1_2 = p0;
    let local_1_1 = p1;
    let local_1_3 = p3;
    let local_1_0 = p4;
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("92%");
      Row.justifyContent(FlexAlign.Start);
      Row.margin({
        "bottom": 20
      });
    }, Row);
    local_1_4.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0) {
        local_1_4.ifElseBranchUpdateFunction(0, function () {
          local_1_4.observeComponentCreation2(function (p0, p1) {
            Image.create(local_1_1);
            Image.width(45);
            Image.height(10);
            Image.margin({
              "right": 12
            });
          }, Image);
        });
      } else {
        local_1_4.ifElseBranchUpdateFunction(1, function () {
          local_1_4.observeComponentCreation2(function (p0, p1) {
            Image.create(local_1_1);
            Image.width(32);
            Image.height(32);
            Image.margin({
              "right": 12
            });
          }, Image);
        });
      }
    }, If);
    If.pop();
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_2 + (local_1_0 ? " WeChat Pay" : " Alipay"));
      Text.fontSize(22);
      Text.fontWeight(FontWeight.Medium);
      Text.fontColor("#333333");
    }, Text);
    Text.pop();
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Text.create("");
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Stack.create();
      Stack.width("92%");
    }, Stack);
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("92%");
      Column.padding(25);
      Column.backgroundColor("#ffffff");
      Column.borderRadius(18);
      Column.shadow({
        "radius": 12,
        "color": "#e8e8e8",
        "offsetX": 0,
        "offsetY": 6
      });
    }, Column);
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width(200);
      Column.height(200);
      Column.backgroundColor("#ffffff");
      Column.borderRadius(12);
      Column.padding(10);
      Column.margin({
        "bottom": 15
      });
      Column.shadow({
        "radius": 8,
        "color": "#e0e0e0",
        "offsetX": 0,
        "offsetY": 4
      });
    }, Column);
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Image.create(local_1_3);
      Image.width(180);
      Image.height(180);
      Image.objectFit(ImageFit.Contain);
    }, Image);
    Column.pop();
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Text.create("用" + (local_1_0 ? "微信" : "支付宝") + "扫这里~  轻轻一扫就好喵！");
      Text.fontSize(14);
      Text.fontColor("#777777");
      Text.margin({
        "bottom": 8
      });
    }, Text);
    Text.pop();
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0 ? "谢谢主人的小鱼干~" : "感谢主人的罐罐资助~");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#FF6B6B");
      Text.margin({
        "top": 5
      });
    }, Text);
    Text.pop();
    Column.pop();
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("92%");
      Column.alignItems(HorizontalAlign.Center);
      Column.position({
        "x": 0,
        "y": -10
      });
    }, Column);
    local_1_4.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0) {
        local_1_4.ifElseBranchUpdateFunction(0, function () {
          local_1_4.observeComponentCreation2(function (p0, p1) {
            Text.create("↖ ฅ^•ﻌ•^ฅ ↗");
            Text.fontSize(12);
            Text.fontColor("#00C80F");
            Text.margin({
              "bottom": 5
            });
          }, Text);
          Text.pop();
        });
      } else {
        local_1_4.ifElseBranchUpdateFunction(1, function () {
          local_1_4.observeComponentCreation2(function (p0, p1) {
            Text.create("↖ (=｀ω´=) ↗");
            Text.fontSize(12);
            Text.fontColor("#00A0E9");
            Text.margin({
              "bottom": 5
            });
          }, Text);
          Text.pop();
        });
      }
    }, If);
    If.pop();
    Column.pop();
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.position({
        "x": "85%",
        "y": "90%"
      });
    }, Row);
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Text.create("🐾");
      Text.fontSize(10);
      Text.opacity(0.1);
      Text.margin({
        "right": 3
      });
    }, Text);
    Text.pop();
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Text.create("🐾");
      Text.fontSize(10);
      Text.opacity(0.1);
    }, Text);
    Text.pop();
    local_1_4.observeComponentCreation2(function (p0, p1) {
      Text.create("🐾");
      Text.fontSize(10);
      Text.opacity(0.1);
      Text.margin({
        "left": 3
      });
    }, Text);
    Text.pop();
    Row.pop();
    Stack.pop();
    Column.pop();
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
  static getEntryName() {
    return "Zanzhu";
  }
}
registerNamedRoute(function () {
  return new Zanzhu(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/Zanzhu",
  "pageFullPath": "entry/src/main/ets/pages/Zanzhu",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
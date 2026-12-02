/*
* class name:L&entry/src/main/ets/pages/FlightPlanPage&;
* Source code created from a .abc file.
*/
import AbilityConstant from "@ohos:app.ability.AbilityConstant";
import { FunctionComponent } from "@bundle:com.huawei.hmsapp.hiai.hsp/agentKitHsp/Index";
import { FunctionController } from "@bundle:com.huawei.hmsapp.hiai.hsp/agentKitHsp/Index";
import { HdsNavigation } from "@hms:hds.hdsBaseComponent";
import { HdsNavigationTitleMode } from "@hms:hds.hdsBaseComponent";
import KnockShareGuideCard from "@normalized:N&&&entry/src/main/ets/components/modules/KnockShareGuideCard&";
import KnockShareGuideIcon from "@normalized:N&&&entry/src/main/ets/components/modules/KnockShareGuideIcon&";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { SegmentButton } from "@ohos:arkui.advanced.SegmentButton";
import { SegmentButtonOptions } from "@ohos:arkui.advanced.SegmentButton";
import { SymbolGlyphModifier } from "@ohos:arkui.modifier";
import { TipsDialog } from "@ohos:arkui.advanced.Dialog";
import cloudData from "@ohos:data.cloudData";
import curves from "@native:ohos.curves";
import dataPreferences from "@ohos:data.preferences";
import dlpAntiPeep from "@hms:security.dlpAntiPeep";
import fileUri from "@ohos:file.fileuri";
import harmonyShare from "@hms:collaboration.harmonyShare";
import { hdsEffect } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import hilog from "@ohos:hilog";
import pasteboard from "@ohos:pasteboard";
import photoAccessHelper from "@ohos:file.photoAccessHelper";
import promptAction from "@ohos:promptAction";
import relationalStore from "@ohos:data.relationalStore";
import systemShare from "@hms:collaboration.systemShare";
import uiMaterial from "@ohos:arkui.uiMaterial";
import utd from "@ohos:data.uniformTypeDescriptor";
import window from "@ohos:window";
let local_0_0, local_0_1;
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
local_0_1 = new Map();
local_0_1.set("ZGGG", "广州白云国际机场");
local_0_1.set("ZGSZ", "深圳宝安国际机场");
local_0_1.set("ZSHC", "杭州萧山国际机场");
local_0_1.set("ZSPD", "上海浦东国际机场");
local_0_1.set("ZSSS", "上海虹桥国际机场");
local_0_1.set("ZBAA", "北京首都国际机场");
local_0_1.set("ZBAD", "北京大兴国际机场");
local_0_1.set("ZUUU", "成都双流国际机场");
local_0_1.set("ZUCD", "成都天府国际机场");
local_0_1.set("ZLXY", "西安咸阳国际机场");
local_0_1.set("ZUCK", "重庆江北国际机场");
local_0_1.set("ZSCN", "南昌昌北国际机场");
local_0_1.set("ZGOW", "汕头外砂机场");
local_0_1.set("ZJHK", "海口美兰国际机场");
local_0_1.set("ZJSY", "三亚凤凰国际机场");
local_0_1.set("ZPPP", "昆明长水国际机场");
local_0_1.set("ZWWW", "乌鲁木齐地窝堡国际机场");
local_0_1.set("ZBTJ", "天津滨海国际机场");
local_0_1.set("ZBYN", "太原武宿国际机场");
local_0_1.set("ZBCF", "呼和浩特白塔国际机场");
local_0_1.set("ZBSJ", "石家庄正定国际机场");
local_0_1.set("ZBDT", "唐山三女河机场");
local_0_1.set("ZBHH", "哈尔滨太平国际机场");
local_0_1.set("ZYCC", "长春龙嘉国际机场");
local_0_1.set("ZYTL", "大连周水子国际机场");
local_0_1.set("ZSSZ", "苏州光福机场");
local_0_1.set("ZSNJ", "南京禄口国际机场");
local_0_1.set("ZSFZ", "福州长桂机场");
local_0_1.set("ZSAM", "厦门高崎国际机场");
local_0_1.set("ZGHA", "长沙黄花国际机场");
local_0_1.set("ZGNN", "南宁吴圩国际机场");
local_0_1.set("ZJQH", "西宁曹家堡机场");
local_0_1.set("ZLIC", "银川河东国际机场");
local_0_1.set("ZBCZ", "长治王村机场");
local_0_1.set("ZBOW", "鄂尔多斯伊金霍洛机场");
local_0_1.set("ZYJM", "佳木斯东郊机场");
local_0_1.set("ZSWZ", "温州龙湾国际机场");
local_0_1.set("ZSXZ", "徐州观音机场");
local_0_1.set("ZSLY", "临沂沭埠岭机场");
local_0_1.set("ZSDY", "东营胜利机场");
local_0_1.set("ZSJN", "济南遥墙国际机场");
local_0_1.set("ZSQD", "青岛胶东国际机场");
local_0_1.set("ZSYT", "烟台蓬莱国际机场");
local_0_1.set("ZSLG", "连云港白塔埠机场");
local_0_1.set("ZSNB", "宁波栎社国际机场");
local_0_1.set("ZSTX", "台州路桥机场");
local_0_1.set("ZSWY", "武夷山机场");
local_0_1.set("ZGKL", "揭阳潮汕国际机场");
local_0_1.set("ZGCD", "常德桃花源机场");
local_0_1.set("ZGFS", "佛山沙堤机场");
local_0_1.set("ZKPY", "平壤顺安国际机场");
local_0_1.set("ZKWS", "元山机场");
local_0_1.set("ZLJQ", "嘉峪关机场");
local_0_1.set("ZLLL", "兰州中川国际机场");
local_0_1.set("ZLXN", "西宁曹家堡机场");
local_0_1.set("ZLYA", "延安二十里铺机场");
local_0_1.set("ZLYL", "榆林榆阳机场");
local_0_1.set("ZMUB", "乌兰巴托成吉思汗国际机场");
local_0_1.set("ZPBS", "鞍山腾鳌机场");
local_0_1.set("ZPCN", "长海大长山岛机场");
local_0_1.set("ZPDH", "丹东浪头机场");
local_0_1.set("ZPMS", "满洲里西郊机场");
local_0_1.set("ZSCG", "常州奔牛国际机场");
local_0_1.set("ZSFY", "阜阳西关机场");
local_0_1.set("ZSGZ", "赣州黄金机场");
local_0_1.set("ZSJD", "建德千岛湖机场");
local_0_1.set("ZSLC", "合肥骆岗国际机场");
local_0_1.set("ZSLQ", "黄山屯溪国际机场");
local_0_1.set("ZSNT", "南通兴东国际机场");
local_0_1.set("ZSQZ", "泉州晋江国际机场");
local_0_1.set("ZUGY", "贵阳龙洞堡国际机场");
local_0_1.set("ZULS", "拉萨贡嘎机场");
local_0_1.set("ZUMY", "绵阳南郊机场");
local_0_1.set("ZUSC", "遂宁安居机场");
local_0_1.set("ZUXC", "西昌青山机场");
local_0_1.set("ZUYB", "宜宾菜坝机场");
local_0_1.set("ZUZY", "遵义新舟机场");
local_0_1.set("ZWDZ", "大足石刻机场");
local_0_1.set("ZWKC", "库车龟兹机场");
local_0_1.set("ZWSH", "莎车叶尔羌机场");
local_0_1.set("ZWTN", "吐鲁番交河机场");
local_0_1.set("ZWUQ", "塔中机场");
local_0_1.set("ZYYJ", "延吉朝阳川机场");
local_0_1.set("ZYAS", "鞍山腾鳌机场");
local_0_1.set("ZYCY", "朝阳机场");
local_0_1.set("ZYDD", "丹东浪头机场");
local_0_1.set("ZYFY", "抚远东极机场");
local_0_1.set("ZYHB", "哈尔滨太平国际机场");
local_0_1.set("ZYHE", "黑河瑷珲机场");
local_0_1.set("ZYPD", "鸡西兴凯湖机场");
local_0_1.set("ZYMD", "牡丹江海浪机场");
local_0_1.set("ZYQQ", "齐齐哈尔三家子机场");
local_0_0 = {
  "background": "#0a0a0a",
  "headerBg": "#1a1a1a",
  "cardBg": "#1e1e1e",
  "textPrimary": "#ffffff",
  "textSecondary": "#b0b0b0",
  "buttonSuccess": "#00cc66",
  "buttonDanger": "#ff3333",
  "buttonInfo": "#007AFF",
  "inputBg": "#2a2a2a"
};
export class SubmitDialogComponent extends ViewPU {
  constructor(p0, p1, p2, p3, p4, p5) {
    let v0, v2;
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
    v0.__isChecked = new ObservedPropertySimplePU(true, v0, "isChecked");
    v0.__submitButtonLightIntensity = new ObservedPropertySimplePU(0, v0, "submitButtonLightIntensity");
    v0.__submitButtonTargetIntensity = new ObservedPropertySimplePU(0, v0, "submitButtonTargetIntensity");
    v2 = {
      "builder": v0.tipDialogBuilder,
      "cancel": v0.existApp,
      "onWillDismiss": function (p0) {
        if (p0.reason === DismissReason.PRESS_BACK) {
          p0.dismiss();
        }
        if (p0.reason === DismissReason.TOUCH_OUTSIDE) {
          p0.dismiss();
        }
      },
      "alignment": DialogAlignment.Center,
      "autoCancel": true,
      "cornerRadius": 20,
      "systemMaterial": new uiMaterial.ImmersiveMaterial({
        "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
      })
    };
    v0.dialogController = new CustomDialogController(v2, v0);
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.isChecked !== undefined) {
      this.isChecked = p0.isChecked;
    }
    if (p0.submitButtonLightIntensity !== undefined) {
      this.submitButtonLightIntensity = p0.submitButtonLightIntensity;
    }
    if (p0.submitButtonTargetIntensity !== undefined) {
      this.submitButtonTargetIntensity = p0.submitButtonTargetIntensity;
    }
    if (p0.dialogController !== undefined) {
      this.dialogController = p0.dialogController;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__isChecked.purgeDependencyOnElmtId(p0);
    this.__submitButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__submitButtonTargetIntensity.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__isChecked.aboutToBeDeleted();
    this.__submitButtonLightIntensity.aboutToBeDeleted();
    this.__submitButtonTargetIntensity.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get isChecked() {
    return this.__isChecked.get();
  }
  set isChecked(p0) {
    this.__isChecked.set(p0);
  }
  get submitButtonLightIntensity() {
    return this.__submitButtonLightIntensity.get();
  }
  set submitButtonLightIntensity(p0) {
    this.__submitButtonLightIntensity.set(p0);
  }
  get submitButtonTargetIntensity() {
    return this.__submitButtonTargetIntensity.get();
  }
  set submitButtonTargetIntensity(p0) {
    this.__submitButtonTargetIntensity.set(p0);
  }
  tipDialogBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*TipsDialog*/;
      if (p1) {
        v0 = new TipsDialog(local_1_0, {
          "imageRes": {
            "id": 16777355,
            "type": 20000,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "imageSize": {
            "width": "auto",
            "height": 180
          },
          "title": "提交飞行计划",
          "content": "您确定要提交当前飞行计划吗？请确认所有信息准确无误。\n如需新建飞行计划，请点击\"重置\"再填写信息并保存。\n点击确认提交后数据会暂时提交到本地存储，后续会与LDP FLY ADS 5.0.0 进行同步。",
          "isChecked": local_1_0.isChecked,
          "checkTips": "我已确认飞行计划信息无误",
          "onCheckedChange": function () {
            local_1_0.isChecked = !local_1_0.isChecked;
          },
          "primaryButton": {
            "value": "取消",
            "action": function () {
              local_1_0.onCancel();
              if (local_1_0.dialogController !== null && local_1_0.dialogController !== undefined) {
                local_1_0.dialogController.close();
              }
              console.info("用户取消提交飞行计划");
            }
          },
          "secondaryButton": {
            "value": "确认提交",
            "action": function () {
              local_1_0.onAccept();
              if (local_1_0.dialogController !== null && local_1_0.dialogController !== undefined) {
                local_1_0.dialogController.close();
              }
              console.info("用户确认提交飞行计划");
            }
          }
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/FlightPlanPage.ets",
          "line": 192,
          "col": 5
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "imageRes": {
              "id": 16777355,
              "type": 20000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            },
            "imageSize": {
              "width": "auto",
              "height": 180
            },
            "title": "提交飞行计划",
            "content": "您确定要提交当前飞行计划吗？请确认所有信息准确无误。\n如需新建飞行计划，请点击\"重置\"再填写信息并保存。\n点击确认提交后数据会暂时提交到本地存储，后续会与LDP FLY ADS 5.0.0 进行同步。",
            "isChecked": local_1_0.isChecked,
            "checkTips": "我已确认飞行计划信息无误",
            "onCheckedChange": function () {
              local_1_0.isChecked = !local_1_0.isChecked;
            },
            "primaryButton": {
              "value": "取消",
              "action": function () {
                local_1_0.onCancel();
                if (local_1_0.dialogController !== null && local_1_0.dialogController !== undefined) {
                  local_1_0.dialogController.close();
                }
                console.info("用户取消提交飞行计划");
              }
            },
            "secondaryButton": {
              "value": "确认提交",
              "action": function () {
                local_1_0.onAccept();
                if (local_1_0.dialogController !== null && local_1_0.dialogController !== undefined) {
                  local_1_0.dialogController.close();
                }
                console.info("用户确认提交飞行计划");
              }
            }
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "isChecked": local_1_0.isChecked
        });
      }
    }, {
      "name": "TipsDialog"
    });
  }
  aboutToDisappear() {
    this.dialogController = undefined;
  }
  onCancel() {
    console.info("用户点击取消按钮");
  }
  onAccept() {
    console.info("用户点击确认提交按钮");
  }
  existApp() {
    console.info("用户点击空白区域关闭对话框");
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("提交计划");
      Button.onClick(function () {
        if (local_1_0.dialogController !== null && local_1_0.dialogController !== undefined) {
          local_1_0.dialogController.open();
        }
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.submitButtonTargetIntensity = 15;
        } else if (p0.type === TouchType.Up) {
          local_1_0.submitButtonTargetIntensity = 0;
        }
      });
      Button.fontSize(16);
      Button.fontColor(local_0_0.textPrimary);
      Button.backgroundColor(local_0_0.buttonSuccess);
      Button.borderRadius(10);
      Button.layoutWeight(1);
      Button.height(48);
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": "#99FFCC",
          "intensity": local_1_0.submitButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
export class LazyDataSource {
  constructor(p0) {
    if (p0 === undefined) {
      p0 = [];
    }
    this.elements = p0;
    this.listeners = new Set();
  }
  totalCount() {
    return this.elements.length;
  }
  getData(p0) {
    return this.elements[p0];
  }
  indexOf(p0) {
    return this.elements.indexOf(p0);
  }
  pinItem(p0, p1) {
    this.elements.splice(p1, 1);
    this.elements.unshift(p0);
    this.listeners.forEach(function (p0) {
      return p0.onDataReloaded();
    });
  }
  pushItem(p0) {
    let local_1_0 = this;
    local_1_0.elements.push(p0);
    local_1_0.listeners.forEach(function (p0) {
      return p0.onDataAdd(local_1_0.elements.length - 1);
    });
  }
  deleteItem(p0) {
    let local_1_0 = this.elements.indexOf(p0);
    if (local_1_0 < 0) {
      return;
    }
    this.elements.splice(local_1_0, 1);
    this.listeners.forEach(function (p0) {
      return p0.onDataDelete(local_1_0);
    });
    return;
  }
  deleteItemByIndex(p0) {
    let local_1_0 = p0;
    this.elements.splice(local_1_0, 1);
    this.listeners.forEach(function (p0) {
      return p0.onDataDelete(local_1_0);
    });
  }
  registerDataChangeListener(p0) {
    this.listeners.add(p0);
  }
  unregisterDataChangeListener(p0) {
    this.listeners.delete(p0);
  }
}
class FlightPage extends ViewPU {
  constructor(p0, p1, p2, p3, p4, p5) {
    let local_1_0 = this;
    if (p3 === undefined) {
      p3 = -1;
    }
    if (p4 === undefined) {
      p4 = undefined;
    }
    local_1_0 = super(p0, p2, p3, p5);
    if (typeof p4 === "function") {
      local_1_0.paramsGenerator_ = p4;
    }
    local_1_0.__flightPlan = new ObservedPropertyObjectPU({
      "id": "",
      "flightNumber": "",
      "departure": "",
      "destination": "",
      "aircraft": "",
      "altitude": "",
      "speed": "",
      "route": "",
      "remarks": "",
      "createdAt": ""
    }, local_1_0, "flightPlan");
    local_1_0.__isSaved = new ObservedPropertySimplePU(false, local_1_0, "isSaved");
    local_1_0.__viewMode = new ObservedPropertySimplePU("edit", local_1_0, "viewMode");
    local_1_0.__historyPlans = new ObservedPropertyObjectPU([], local_1_0, "historyPlans");
    local_1_0.__isAnimating = new ObservedPropertySimplePU(false, local_1_0, "isAnimating");
    local_1_0.__backgroundUri = new ObservedPropertySimplePU("", local_1_0, "backgroundUri");
    local_1_0.__showBackgroundOptions = new ObservedPropertySimplePU(false, local_1_0, "showBackgroundOptions");
    local_1_0.__backgroundOptionsVisible = new ObservedPropertySimplePU(false, local_1_0, "backgroundOptionsVisible");
    local_1_0.__historyDataSource = new ObservedPropertyObjectPU(new LazyDataSource(), local_1_0, "historyDataSource");
    local_1_0.__isPeeping = new ObservedPropertySimplePU(false, local_1_0, "isPeeping");
    local_1_0.__showQRCodeSheet = new ObservedPropertySimplePU(false, local_1_0, "showQRCodeSheet");
    local_1_0.cardSwiperResourcesPhone = [{
      "text": "对方手机需 HarmonyOS 6 及以上版本。",
      "rawfilePrefix": "knock_share_guide/knock_share_guide_phone_",
      "framesCount": 128,
      "startDelay": 50,
      "stopDelay": 500
    }];
    local_1_0.cardSwiperResources = [{
      "text": "对方手机需 HarmonyOS 6 及以上版本。",
      "rawfilePrefix": "knock_share_guide/knock_share_guide_phone_",
      "framesCount": 128,
      "startDelay": 50,
      "stopDelay": 500
    }, {
      "text": "对方电脑需 HarmonyOS 6 及以上版本。",
      "rawfilePrefix": "knock_share_guide/knock_share_guide_pc_",
      "framesCount": 104,
      "startDelay": 50,
      "stopDelay": 50
    }];
    local_1_0.__segmentOptions = new ObservedPropertyObjectPU(SegmentButtonOptions.tab({
      "buttons": [{
        "text": "创建计划"
      }, {
        "text": "历史计划"
      }],
      "backgroundColor": Color.Transparent,
      "backgroundBlurStyle": BlurStyle.BACKGROUND_THICK
    }), local_1_0, "segmentOptions");
    local_1_0.__segmentSelectedIndexes = new ObservedPropertyObjectPU([0], local_1_0, "segmentSelectedIndexes");
    local_1_0.__flowLightController = new ObservedPropertyObjectPU(new hdsEffect.ShaderEffectController(), local_1_0, "flowLightController");
    local_1_0.__focusedInput = new ObservedPropertySimplePU("", local_1_0, "focusedInput");
    local_1_0.__isAgentSupport = new ObservedPropertySimplePU(false, local_1_0, "isAgentSupport");
    local_1_0.controller = new FunctionController();
    local_1_0.agentId = "agentd3cb1c79a8a842cdb386be94c1bd6a68";
    local_1_0.__resetButtonLightIntensity = new ObservedPropertySimplePU(0, local_1_0, "resetButtonLightIntensity");
    local_1_0.__resetButtonTargetIntensity = new ObservedPropertySimplePU(0, local_1_0, "resetButtonTargetIntensity");
    local_1_0.__shareButtonLightIntensity = new ObservedPropertySimplePU(0, local_1_0, "shareButtonLightIntensity");
    local_1_0.__shareButtonTargetIntensity = new ObservedPropertySimplePU(0, local_1_0, "shareButtonTargetIntensity");
    local_1_0.__generalLightIntensity = new ObservedPropertySimplePU(0, local_1_0, "generalLightIntensity");
    local_1_0.__cardTranslateY = new ObservedPropertySimplePU(0, local_1_0, "cardTranslateY");
    local_1_0.__cardOpacity = new ObservedPropertySimplePU(1, local_1_0, "cardOpacity");
    local_1_0.__pageTransitionOffset = new ObservedPropertySimplePU(0, local_1_0, "pageTransitionOffset");
    local_1_0.preferences = null;
    local_1_0.windowId = -1;
    local_1_0.antiPeepInitialized = false;
    local_1_0.shareCallbackRegistered = false;
    local_1_0.knockShareCallbackRegistered = false;
    local_1_0.lightAnimationTimer = null;
    local_1_0.__copyIconModifier = new ObservedPropertyObjectPU(new SymbolGlyphModifier({
      "id": 125831934,
      "type": 40000,
      "params": [],
      "bundleName": "com.example.ldpflyefb",
      "moduleName": "entry"
    }).fontSize("20vp"), local_1_0, "copyIconModifier");
    local_1_0.__editIconModifier = new ObservedPropertyObjectPU(new SymbolGlyphModifier({
      "id": 125831948,
      "type": 40000,
      "params": [],
      "bundleName": "com.example.ldpflyefb",
      "moduleName": "entry"
    }).fontSize("20vp"), local_1_0, "editIconModifier");
    local_1_0.__exportIconModifier = new ObservedPropertyObjectPU(new SymbolGlyphModifier({
      "id": 125831499,
      "type": 40000,
      "params": [],
      "bundleName": "com.example.ldpflyefb",
      "moduleName": "entry"
    }).fontSize("20vp"), local_1_0, "exportIconModifier");
    local_1_0.__deleteIconModifier = new ObservedPropertyObjectPU(new SymbolGlyphModifier({
      "id": 125831542,
      "type": 40000,
      "params": [],
      "bundleName": "com.example.ldpflyefb",
      "moduleName": "entry"
    }).fontSize("20vp"), local_1_0, "deleteIconModifier");
    local_1_0.__isDatabaseReady = new ObservedPropertySimplePU(false, local_1_0, "isDatabaseReady");
    local_1_0.__syncStatus = new ObservedPropertySimplePU("未开启同步", local_1_0, "syncStatus");
    local_1_0.store = undefined;
    local_1_0.__syncProgress = new ObservedPropertySimplePU(0, local_1_0, "syncProgress");
    local_1_0.__syncMessage = new ObservedPropertySimplePU("", local_1_0, "syncMessage");
    local_1_0.scrollerForScroll = new Scroller();
    local_1_0.__customMaterialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.EXQUISITE, local_1_0, "customMaterialLevel");
    local_1_0.__searchValue = new ObservedPropertySimplePU("", local_1_0, "searchValue");
    local_1_0.onAgentOpenedCallback = function () {
      hilog.info(1, "AgentExample", "agent dialog opened callback");
    };
    local_1_0.onAgentClosedCallback = function () {
      hilog.info(1, "AgentExample", "agent dialog closed callback");
    };
    local_1_0.dlpAntiPeepCallback = async function (p0) {
      if (p0 === dlpAntiPeep.DlpAntiPeepStatus.PASS) {
        console.info("DlpAntiPeepStatus is PASS.");
        if (local_1_0.isPeeping) {
          local_1_0.isPeeping = false;
        }
      } else if (p0 === dlpAntiPeep.DlpAntiPeepStatus.HIDE) {
        console.info("DlpAntiPeepStatus is HIDE.");
        if (!local_1_0.isPeeping) {
          local_1_0.isPeeping = true;
          await local_1_0.setAntiPeepMaskLayer();
        }
      }
      return undefined;
    };
    local_1_0.shareCallback = function (p0) {
      let v1 /*fileUri*/, v2 /*harmonyShare*/, v4;
      let local_2_1;
      let local_2_0 = p0;
      try {
        if (!local_1_0.flightPlan.flightNumber && !local_1_0.flightPlan.departure) {
          if (!local_1_0.flightPlan.destination) {
            local_2_0.reject(harmonyShare.SharableErrorCode.NO_CONTENT_ERROR);
            promptAction.showToast({
              "message": "没有飞行计划数据可分享",
              "duration": 2000
            });
            return;
          }
        }
        v1 = "https://system.ldpfly.cn/hmos/flightplan?data=" + encodeURIComponent(JSON.stringify({
          "flightNumber": local_1_0.flightPlan.flightNumber,
          "departure": local_1_0.flightPlan.departure,
          "destination": local_1_0.flightPlan.destination,
          "aircraft": local_1_0.flightPlan.aircraft,
          "altitude": local_1_0.flightPlan.altitude,
          "speed": local_1_0.flightPlan.speed,
          "route": local_1_0.flightPlan.route,
          "remarks": local_1_0.flightPlan.remarks
        }));
        v2 = getContext(local_1_0);
        v4 = {
          "utd": utd.UniformDataType.HYPERLINK,
          "content": v1,
          "title": "LDP FLY EFB飞行计划",
          "description": "航班: " + (local_1_0.flightPlan.flightNumber || "未指定") + " 从 " + local_1_0.flightPlan.departure + " 到 " + local_1_0.flightPlan.destination + "",
          "thumbnailUri": local_1_0.backgroundUri ? fileUri.getUriFromPath(local_1_0.backgroundUri) : fileUri.getUriFromPath(v2.filesDir + "/flight_preview.png")
        };
        local_2_1 = new systemShare.SharedData(v4);
        setTimeout(function () {
          local_2_0.share(local_2_1).catch(function () {
            local_2_0.reject(harmonyShare.SharableErrorCode.NO_CONTENT_ERROR);
          });
        }, 500);
        console.info("Flight plan shared successfully via App Linking with preview image");
      } catch (catchAcc) {
        console.error("Failed to share flight plan:", catchAcc);
        local_2_0.reject(harmonyShare.SharableErrorCode.NO_CONTENT_ERROR);
        promptAction.showToast({
          "message": "分享失败，请重试",
          "duration": 2000
        });
      }
    };
    local_1_0.knockShareCallback = function (p0) {
      let v1 /*fileUri*/, v2 /*harmonyShare*/, v4;
      let local_2_0 = p0;
      try {
        if (!local_1_0.flightPlan.flightNumber && !local_1_0.flightPlan.departure) {
          if (!local_1_0.flightPlan.destination) {
            local_2_0.reject(harmonyShare.SharableErrorCode.NO_CONTENT_ERROR);
            promptAction.showToast({
              "message": "没有飞行计划数据可分享",
              "duration": 2000
            });
            return;
          }
        }
        v1 = "https://system.ldpfly.cn/hmos/flightplan?data=" + encodeURIComponent(JSON.stringify({
          "flightNumber": local_1_0.flightPlan.flightNumber,
          "departure": local_1_0.flightPlan.departure,
          "destination": local_1_0.flightPlan.destination,
          "aircraft": local_1_0.flightPlan.aircraft,
          "altitude": local_1_0.flightPlan.altitude,
          "speed": local_1_0.flightPlan.speed,
          "route": local_1_0.flightPlan.route,
          "remarks": local_1_0.flightPlan.remarks
        }));
        v2 = getContext(local_1_0);
        v4 = {
          "utd": utd.UniformDataType.HYPERLINK,
          "content": v1,
          "title": "LDP FLY EFB飞行计划",
          "description": "航班: " + (local_1_0.flightPlan.flightNumber || "未指定") + " 从 " + local_1_0.flightPlan.departure + " 到 " + local_1_0.flightPlan.destination + "",
          "thumbnailUri": local_1_0.backgroundUri ? fileUri.getUriFromPath(local_1_0.backgroundUri) : fileUri.getUriFromPath(v2.filesDir + "/flight_preview.png")
        };
        local_2_0.share(new systemShare.SharedData(v4)).catch(function () {
          local_2_0.reject(harmonyShare.SharableErrorCode.NO_CONTENT_ERROR);
        });
        console.info("Flight plan shared successfully via knock share with preview image");
      } catch (catchAcc) {
        console.error("Failed to share flight plan via knock share:", catchAcc);
        local_2_0.reject(harmonyShare.SharableErrorCode.NO_CONTENT_ERROR);
        promptAction.showToast({
          "message": "隔空投送失败，请重试",
          "duration": 2000
        });
      }
    };
    local_1_0.setInitiallyProvidedValue(p1);
    local_1_0.declareWatch("segmentSelectedIndexes", local_1_0.onSegmentSelectedIndexesChange);
    local_1_0.finalizeConstruction();
    return local_1_0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.flightPlan !== undefined) {
      this.flightPlan = p0.flightPlan;
    }
    if (p0.isSaved !== undefined) {
      this.isSaved = p0.isSaved;
    }
    if (p0.viewMode !== undefined) {
      this.viewMode = p0.viewMode;
    }
    if (p0.historyPlans !== undefined) {
      this.historyPlans = p0.historyPlans;
    }
    if (p0.isAnimating !== undefined) {
      this.isAnimating = p0.isAnimating;
    }
    if (p0.backgroundUri !== undefined) {
      this.backgroundUri = p0.backgroundUri;
    }
    if (p0.showBackgroundOptions !== undefined) {
      this.showBackgroundOptions = p0.showBackgroundOptions;
    }
    if (p0.backgroundOptionsVisible !== undefined) {
      this.backgroundOptionsVisible = p0.backgroundOptionsVisible;
    }
    if (p0.historyDataSource !== undefined) {
      this.historyDataSource = p0.historyDataSource;
    }
    if (p0.isPeeping !== undefined) {
      this.isPeeping = p0.isPeeping;
    }
    if (p0.showQRCodeSheet !== undefined) {
      this.showQRCodeSheet = p0.showQRCodeSheet;
    }
    if (p0.cardSwiperResourcesPhone !== undefined) {
      this.cardSwiperResourcesPhone = p0.cardSwiperResourcesPhone;
    }
    if (p0.cardSwiperResources !== undefined) {
      this.cardSwiperResources = p0.cardSwiperResources;
    }
    if (p0.segmentOptions !== undefined) {
      this.segmentOptions = p0.segmentOptions;
    }
    if (p0.segmentSelectedIndexes !== undefined) {
      this.segmentSelectedIndexes = p0.segmentSelectedIndexes;
    }
    if (p0.flowLightController !== undefined) {
      this.flowLightController = p0.flowLightController;
    }
    if (p0.focusedInput !== undefined) {
      this.focusedInput = p0.focusedInput;
    }
    if (p0.isAgentSupport !== undefined) {
      this.isAgentSupport = p0.isAgentSupport;
    }
    if (p0.controller !== undefined) {
      this.controller = p0.controller;
    }
    if (p0.agentId !== undefined) {
      this.agentId = p0.agentId;
    }
    if (p0.resetButtonLightIntensity !== undefined) {
      this.resetButtonLightIntensity = p0.resetButtonLightIntensity;
    }
    if (p0.resetButtonTargetIntensity !== undefined) {
      this.resetButtonTargetIntensity = p0.resetButtonTargetIntensity;
    }
    if (p0.shareButtonLightIntensity !== undefined) {
      this.shareButtonLightIntensity = p0.shareButtonLightIntensity;
    }
    if (p0.shareButtonTargetIntensity !== undefined) {
      this.shareButtonTargetIntensity = p0.shareButtonTargetIntensity;
    }
    if (p0.generalLightIntensity !== undefined) {
      this.generalLightIntensity = p0.generalLightIntensity;
    }
    if (p0.cardTranslateY !== undefined) {
      this.cardTranslateY = p0.cardTranslateY;
    }
    if (p0.cardOpacity !== undefined) {
      this.cardOpacity = p0.cardOpacity;
    }
    if (p0.pageTransitionOffset !== undefined) {
      this.pageTransitionOffset = p0.pageTransitionOffset;
    }
    if (p0.preferences !== undefined) {
      this.preferences = p0.preferences;
    }
    if (p0.windowId !== undefined) {
      this.windowId = p0.windowId;
    }
    if (p0.antiPeepInitialized !== undefined) {
      this.antiPeepInitialized = p0.antiPeepInitialized;
    }
    if (p0.shareCallbackRegistered !== undefined) {
      this.shareCallbackRegistered = p0.shareCallbackRegistered;
    }
    if (p0.knockShareCallbackRegistered !== undefined) {
      this.knockShareCallbackRegistered = p0.knockShareCallbackRegistered;
    }
    if (p0.lightAnimationTimer !== undefined) {
      this.lightAnimationTimer = p0.lightAnimationTimer;
    }
    if (p0.copyIconModifier !== undefined) {
      this.copyIconModifier = p0.copyIconModifier;
    }
    if (p0.editIconModifier !== undefined) {
      this.editIconModifier = p0.editIconModifier;
    }
    if (p0.exportIconModifier !== undefined) {
      this.exportIconModifier = p0.exportIconModifier;
    }
    if (p0.deleteIconModifier !== undefined) {
      this.deleteIconModifier = p0.deleteIconModifier;
    }
    if (p0.isDatabaseReady !== undefined) {
      this.isDatabaseReady = p0.isDatabaseReady;
    }
    if (p0.syncStatus !== undefined) {
      this.syncStatus = p0.syncStatus;
    }
    if (p0.store !== undefined) {
      this.store = p0.store;
    }
    if (p0.syncProgress !== undefined) {
      this.syncProgress = p0.syncProgress;
    }
    if (p0.syncMessage !== undefined) {
      this.syncMessage = p0.syncMessage;
    }
    if (p0.scrollerForScroll !== undefined) {
      this.scrollerForScroll = p0.scrollerForScroll;
    }
    if (p0.customMaterialLevel !== undefined) {
      this.customMaterialLevel = p0.customMaterialLevel;
    }
    if (p0.searchValue !== undefined) {
      this.searchValue = p0.searchValue;
    }
    if (p0.onAgentOpenedCallback !== undefined) {
      this.onAgentOpenedCallback = p0.onAgentOpenedCallback;
    }
    if (p0.onAgentClosedCallback !== undefined) {
      this.onAgentClosedCallback = p0.onAgentClosedCallback;
    }
    if (p0.dlpAntiPeepCallback !== undefined) {
      this.dlpAntiPeepCallback = p0.dlpAntiPeepCallback;
    }
    if (p0.shareCallback !== undefined) {
      this.shareCallback = p0.shareCallback;
    }
    if (p0.knockShareCallback !== undefined) {
      this.knockShareCallback = p0.knockShareCallback;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__flightPlan.purgeDependencyOnElmtId(p0);
    this.__isSaved.purgeDependencyOnElmtId(p0);
    this.__viewMode.purgeDependencyOnElmtId(p0);
    this.__historyPlans.purgeDependencyOnElmtId(p0);
    this.__isAnimating.purgeDependencyOnElmtId(p0);
    this.__backgroundUri.purgeDependencyOnElmtId(p0);
    this.__showBackgroundOptions.purgeDependencyOnElmtId(p0);
    this.__backgroundOptionsVisible.purgeDependencyOnElmtId(p0);
    this.__historyDataSource.purgeDependencyOnElmtId(p0);
    this.__isPeeping.purgeDependencyOnElmtId(p0);
    this.__showQRCodeSheet.purgeDependencyOnElmtId(p0);
    this.__segmentOptions.purgeDependencyOnElmtId(p0);
    this.__segmentSelectedIndexes.purgeDependencyOnElmtId(p0);
    this.__flowLightController.purgeDependencyOnElmtId(p0);
    this.__focusedInput.purgeDependencyOnElmtId(p0);
    this.__isAgentSupport.purgeDependencyOnElmtId(p0);
    this.__resetButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__resetButtonTargetIntensity.purgeDependencyOnElmtId(p0);
    this.__shareButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__shareButtonTargetIntensity.purgeDependencyOnElmtId(p0);
    this.__generalLightIntensity.purgeDependencyOnElmtId(p0);
    this.__cardTranslateY.purgeDependencyOnElmtId(p0);
    this.__cardOpacity.purgeDependencyOnElmtId(p0);
    this.__pageTransitionOffset.purgeDependencyOnElmtId(p0);
    this.__copyIconModifier.purgeDependencyOnElmtId(p0);
    this.__editIconModifier.purgeDependencyOnElmtId(p0);
    this.__exportIconModifier.purgeDependencyOnElmtId(p0);
    this.__deleteIconModifier.purgeDependencyOnElmtId(p0);
    this.__isDatabaseReady.purgeDependencyOnElmtId(p0);
    this.__syncStatus.purgeDependencyOnElmtId(p0);
    this.__syncProgress.purgeDependencyOnElmtId(p0);
    this.__syncMessage.purgeDependencyOnElmtId(p0);
    this.__customMaterialLevel.purgeDependencyOnElmtId(p0);
    this.__searchValue.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__flightPlan.aboutToBeDeleted();
    this.__isSaved.aboutToBeDeleted();
    this.__viewMode.aboutToBeDeleted();
    this.__historyPlans.aboutToBeDeleted();
    this.__isAnimating.aboutToBeDeleted();
    this.__backgroundUri.aboutToBeDeleted();
    this.__showBackgroundOptions.aboutToBeDeleted();
    this.__backgroundOptionsVisible.aboutToBeDeleted();
    this.__historyDataSource.aboutToBeDeleted();
    this.__isPeeping.aboutToBeDeleted();
    this.__showQRCodeSheet.aboutToBeDeleted();
    this.__segmentOptions.aboutToBeDeleted();
    this.__segmentSelectedIndexes.aboutToBeDeleted();
    this.__flowLightController.aboutToBeDeleted();
    this.__focusedInput.aboutToBeDeleted();
    this.__isAgentSupport.aboutToBeDeleted();
    this.__resetButtonLightIntensity.aboutToBeDeleted();
    this.__resetButtonTargetIntensity.aboutToBeDeleted();
    this.__shareButtonLightIntensity.aboutToBeDeleted();
    this.__shareButtonTargetIntensity.aboutToBeDeleted();
    this.__generalLightIntensity.aboutToBeDeleted();
    this.__cardTranslateY.aboutToBeDeleted();
    this.__cardOpacity.aboutToBeDeleted();
    this.__pageTransitionOffset.aboutToBeDeleted();
    this.__copyIconModifier.aboutToBeDeleted();
    this.__editIconModifier.aboutToBeDeleted();
    this.__exportIconModifier.aboutToBeDeleted();
    this.__deleteIconModifier.aboutToBeDeleted();
    this.__isDatabaseReady.aboutToBeDeleted();
    this.__syncStatus.aboutToBeDeleted();
    this.__syncProgress.aboutToBeDeleted();
    this.__syncMessage.aboutToBeDeleted();
    this.__customMaterialLevel.aboutToBeDeleted();
    this.__searchValue.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get flightPlan() {
    return this.__flightPlan.get();
  }
  set flightPlan(p0) {
    this.__flightPlan.set(p0);
  }
  get isSaved() {
    return this.__isSaved.get();
  }
  set isSaved(p0) {
    this.__isSaved.set(p0);
  }
  get viewMode() {
    return this.__viewMode.get();
  }
  set viewMode(p0) {
    this.__viewMode.set(p0);
  }
  get historyPlans() {
    return this.__historyPlans.get();
  }
  set historyPlans(p0) {
    this.__historyPlans.set(p0);
  }
  get isAnimating() {
    return this.__isAnimating.get();
  }
  set isAnimating(p0) {
    this.__isAnimating.set(p0);
  }
  get backgroundUri() {
    return this.__backgroundUri.get();
  }
  set backgroundUri(p0) {
    this.__backgroundUri.set(p0);
  }
  get showBackgroundOptions() {
    return this.__showBackgroundOptions.get();
  }
  set showBackgroundOptions(p0) {
    this.__showBackgroundOptions.set(p0);
  }
  get backgroundOptionsVisible() {
    return this.__backgroundOptionsVisible.get();
  }
  set backgroundOptionsVisible(p0) {
    this.__backgroundOptionsVisible.set(p0);
  }
  get historyDataSource() {
    return this.__historyDataSource.get();
  }
  set historyDataSource(p0) {
    this.__historyDataSource.set(p0);
  }
  get isPeeping() {
    return this.__isPeeping.get();
  }
  set isPeeping(p0) {
    this.__isPeeping.set(p0);
  }
  get showQRCodeSheet() {
    return this.__showQRCodeSheet.get();
  }
  set showQRCodeSheet(p0) {
    this.__showQRCodeSheet.set(p0);
  }
  get segmentOptions() {
    return this.__segmentOptions.get();
  }
  set segmentOptions(p0) {
    this.__segmentOptions.set(p0);
  }
  get segmentSelectedIndexes() {
    return this.__segmentSelectedIndexes.get();
  }
  set segmentSelectedIndexes(p0) {
    this.__segmentSelectedIndexes.set(p0);
  }
  get flowLightController() {
    return this.__flowLightController.get();
  }
  set flowLightController(p0) {
    this.__flowLightController.set(p0);
  }
  get focusedInput() {
    return this.__focusedInput.get();
  }
  set focusedInput(p0) {
    this.__focusedInput.set(p0);
  }
  get isAgentSupport() {
    return this.__isAgentSupport.get();
  }
  set isAgentSupport(p0) {
    this.__isAgentSupport.set(p0);
  }
  get resetButtonLightIntensity() {
    return this.__resetButtonLightIntensity.get();
  }
  set resetButtonLightIntensity(p0) {
    this.__resetButtonLightIntensity.set(p0);
  }
  get resetButtonTargetIntensity() {
    return this.__resetButtonTargetIntensity.get();
  }
  set resetButtonTargetIntensity(p0) {
    this.__resetButtonTargetIntensity.set(p0);
  }
  get shareButtonLightIntensity() {
    return this.__shareButtonLightIntensity.get();
  }
  set shareButtonLightIntensity(p0) {
    this.__shareButtonLightIntensity.set(p0);
  }
  get shareButtonTargetIntensity() {
    return this.__shareButtonTargetIntensity.get();
  }
  set shareButtonTargetIntensity(p0) {
    this.__shareButtonTargetIntensity.set(p0);
  }
  get generalLightIntensity() {
    return this.__generalLightIntensity.get();
  }
  set generalLightIntensity(p0) {
    this.__generalLightIntensity.set(p0);
  }
  get cardTranslateY() {
    return this.__cardTranslateY.get();
  }
  set cardTranslateY(p0) {
    this.__cardTranslateY.set(p0);
  }
  get cardOpacity() {
    return this.__cardOpacity.get();
  }
  set cardOpacity(p0) {
    this.__cardOpacity.set(p0);
  }
  get pageTransitionOffset() {
    return this.__pageTransitionOffset.get();
  }
  set pageTransitionOffset(p0) {
    this.__pageTransitionOffset.set(p0);
  }
  get copyIconModifier() {
    return this.__copyIconModifier.get();
  }
  set copyIconModifier(p0) {
    this.__copyIconModifier.set(p0);
  }
  get editIconModifier() {
    return this.__editIconModifier.get();
  }
  set editIconModifier(p0) {
    this.__editIconModifier.set(p0);
  }
  get exportIconModifier() {
    return this.__exportIconModifier.get();
  }
  set exportIconModifier(p0) {
    this.__exportIconModifier.set(p0);
  }
  get deleteIconModifier() {
    return this.__deleteIconModifier.get();
  }
  set deleteIconModifier(p0) {
    this.__deleteIconModifier.set(p0);
  }
  get isDatabaseReady() {
    return this.__isDatabaseReady.get();
  }
  set isDatabaseReady(p0) {
    this.__isDatabaseReady.set(p0);
  }
  get syncStatus() {
    return this.__syncStatus.get();
  }
  set syncStatus(p0) {
    this.__syncStatus.set(p0);
  }
  get syncProgress() {
    return this.__syncProgress.get();
  }
  set syncProgress(p0) {
    this.__syncProgress.set(p0);
  }
  get syncMessage() {
    return this.__syncMessage.get();
  }
  set syncMessage(p0) {
    this.__syncMessage.set(p0);
  }
  get customMaterialLevel() {
    return this.__customMaterialLevel.get();
  }
  set customMaterialLevel(p0) {
    this.__customMaterialLevel.set(p0);
  }
  get searchValue() {
    return this.__searchValue.get();
  }
  set searchValue(p0) {
    this.__searchValue.set(p0);
  }
  static getEntryName() {
    return "FlightPage";
  }
  showSyncInfoDialog() {
    let local_1_0 = this;
    local_1_0.getUIContext().showAlertDialog({
      "title": "华为云空间服务说明",
      "subtitle": "请确保网络连接正常",
      "message": "云同步功能可将您的飞行计划数据自动备份到云端，确保数据安全。\n\n" + "华为处理的个人数据清单如下：\n" + "- 用户数据：包括航班号、起飞机场、目的地机场、机型、巡航高度、巡航速度、航路、备注信息等。\n" + "- 数据用途：用于数据备份与同步，避免因应用卸载或设备丢失导致数据永久丢失。\n" + "- 存留期：存储在云空间的数据将保存至用户主动删除为止。\n\n" + "您可以在\"设置 - 云空间\"中管理同步功能和存储在云空间的数据。",
      "autoCancel": true,
      "alignment": DialogAlignment.Center,
      "offset": {
        "dx": 0,
        "dy": -20
      },
      "buttonDirection": DialogButtonDirection.HORIZONTAL,
      "buttons": [{
        "value": "打开华为云空间",
        "action": function () {
          local_1_0.openCloudDrive();
        }
      }, {
        "value": "知道了",
        "action": function () {}
      }],
      "cancel": function () {
        console.log("Closed callbacks");
      },
      "onWillDismiss": function (p0) {
        if (p0.reason === DismissReason.PRESS_BACK) {
          p0.dismiss();
        }
        if (p0.reason === DismissReason.TOUCH_OUTSIDE) {
          p0.dismiss();
        }
      },
      "systemMaterial": new uiMaterial.ImmersiveMaterial({
        "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
      })
    });
  }
  openCloudDrive() {
    let v0 /*promptAction*/ = this.getUIContext().getHostContext();
    try {
      v0 = v0.openLink("hicloud://cloudDrive/getInfo?path=MainActivity", {
        "appLinkingOnly": false
      }).then(function () {
        hilog.info(65280, "[FlightPlanPage]", "openLink to cloud drive success.");
      });
      v0.catch(function (p0) {
        hilog.error(65280, "[FlightPlanPage]", "openLink failed. Code is " + p0.code + ", message is " + p0.message + "");
        promptAction.showToast({
          "message": "打开云存储失败，请确保已安装华为云服务",
          "duration": 3000
        });
      });
    } catch (catchAcc) {
      hilog.error(65280, "[FlightPlanPage]", "Failed to open cloud drive. Code is " + catchAcc.code + ", message is " + catchAcc.message + "");
      promptAction.showToast({
        "message": "打开云存储失败",
        "duration": 3000
      });
    }
  }
  handleMenuClick(p0) {
    if (p0 === 0) {
      this.saveFlightPlan();
      this.manualSync();
    }
  }
  aboutToAppear() {
    this.initPreferences();
    this.initAntiPeepProtection();
    this.registerShareCallback();
    this.registerKnockShareCallback();
    this.setNavigationBarTransparent();
    this.initAgentListeners();
    this.checkAgentSupport();
    this.startLightAnimation();
    this.initDatabase();
    if (hdsMaterial.getSystemMaterialTypes().indexOf(hdsMaterial.MaterialType.IMMERSIVE) < 0) {
      this.customMaterialLevel = hdsMaterial.MaterialLevel.SMOOTH;
    }
  }
  onPageShow() {
    getContext(this).setMissionContinueState(AbilityConstant.ContinueState.ACTIVE, function (p0) {
      console.info("setMissionContinueState ACTIVE result: ", JSON.stringify(p0));
    });
  }
  onPageHide() {
    getContext(this).setMissionContinueState(AbilityConstant.ContinueState.INACTIVE, function (p0) {
      console.info("setMissionContinueState INACTIVE result: ", JSON.stringify(p0));
    });
  }
  aboutToDisappear() {
    try {
      if (this.antiPeepInitialized) {
        dlpAntiPeep.off("dlpAntiPeep", this.dlpAntiPeepCallback);
        this.antiPeepInitialized = false;
      }
    } catch (catchAcc) {
      console.error("Failed to unregister dlp anti-peep listener:", catchAcc);
    }
    try {
      if (this.shareCallbackRegistered) {
        harmonyShare.off("knockShare", this.shareCallback);
        this.shareCallbackRegistered = false;
      }
    } catch (catchAcc) {
      console.error("Failed to unregister share callback:", catchAcc);
    }
    try {
      if (this.knockShareCallbackRegistered) {
        harmonyShare.off("gesturesShare", this.knockShareCallback);
        this.knockShareCallbackRegistered = false;
      }
    } catch (catchAcc) {
      console.error("Failed to unregister knock share callback:", catchAcc);
    }
    try {
      if (this.controller !== null && this.controller !== undefined) {
        this.controller.off("agentDialogOpened");
      }
      if (this.controller !== null && this.controller !== undefined) {
        this.controller.off("agentDialogClosed");
      }
    } catch (catchAcc) {
      console.error("Failed to unregister agent listeners:", catchAcc);
    }
    this.stopLightAnimation();
  }
  async initDatabase() {
    try {
      await cloudData.setCloudStrategy(cloudData.StrategyType.NETWORK, [cloudData.NetWorkStrategy.WIFI, cloudData.NetWorkStrategy.CELLULAR]);
      this.store = await relationalStore.getRdbStore(getContext(this), {
        "name": "FlightPlan.db",
        "securityLevel": relationalStore.SecurityLevel.S1,
        "autoCleanDirtyData": true
      });
      await this.store.executeSql("\n      CREATE TABLE IF NOT EXISTS FlightPlan (\n        id TEXT PRIMARY KEY,\n        flightNumber TEXT,\n        departure TEXT,\n        destination TEXT,\n        aircraft TEXT,\n        altitude TEXT,\n        speed TEXT,\n        route TEXT,\n        remarks TEXT,\n        createdAt TEXT,\n        status INTEGER DEFAULT 0\n      )\n    ");
      await this.store.setDistributedTables(["FlightPlan"], relationalStore.DistributedType.DISTRIBUTED_CLOUD, {
        "autoSync": true
      });
      this.subscribeDataChange();
      this.isDatabaseReady = true;
      await this.loadFlightPlansFromDB();
    } catch (catchAcc) {
      console.error("Database initialization failed:", catchAcc);
    }
    return undefined;
  }
  subscribeDataChange() {
    let local_1_0 = this;
    if (local_1_0.store) {
      try {
        local_1_0.store.on("dataChange", relationalStore.SubscribeType.SUBSCRIBE_TYPE_CLOUD, function (p0) {
          console.info("Cloud data changed:", JSON.stringify(p0));
          local_1_0.loadFlightPlansFromDB();
        });
        local_1_0.store.on("autoSyncProgress", function (p0) {
          console.info("Auto sync progress: " + JSON.stringify(p0) + "");
          local_1_0.handleSyncStatus(p0.code);
        });
      } catch (catchAcc) {
        console.error("Subscribe data change failed: " + JSON.stringify(catchAcc) + "");
      }
    }
  }
  handleSyncStatus(p0) {
    switch (p0) {
      case 0:
        this.syncStatus = "已与云空间同步";
        this.syncMessage = "同步完成";
        this.syncProgress = 100;
        promptAction.showToast({
          "message": "同步完成",
          "duration": 1000
        });
        break;
      case 1:
        this.syncStatus = "与云空间同步已暂停";
        this.syncMessage = "同步已暂停";
        this.syncProgress = 0;
        promptAction.showToast({
          "message": "同步已暂停",
          "duration": 2000
        });
        break;
      case 2:
        this.syncStatus = "网络错误，与云空间同步已暂停";
        this.syncMessage = "网络错误，请检查网络连接";
        this.syncProgress = 0;
        promptAction.showToast({
          "message": "网络错误，请检查网络连接",
          "duration": 2000
        });
        break;
      case 3:
        this.syncStatus = "未开启同步";
        this.syncMessage = "请在\"设置-云空间\"中开启应用同步功能";
        this.syncProgress = 0;
        promptAction.showToast({
          "message": "请在\"设置-云空间\"中开启应用同步功能",
          "duration": 3000
        });
        break;
      case 4:
        this.syncStatus = "与云空间同步已暂停，稍后将自动重试";
        this.syncMessage = "同步暂停，稍后重试";
        this.syncProgress = 50;
        promptAction.showToast({
          "message": "同步暂停，稍后重试",
          "duration": 2000
        });
        break;
      case 5:
        this.syncStatus = "超出数据上限，与云空间同步已暂停";
        this.syncMessage = "超出数据上限，请清理数据";
        this.syncProgress = 0;
        promptAction.showToast({
          "message": "超出数据上限，请清理数据",
          "duration": 2000
        });
        break;
      case 6:
        this.syncStatus = "云空间存储空间不足，请前往\"设置-云空间\"管理";
        this.syncMessage = "云空间存储空间不足，请前往\"设置-云空间\"管理";
        this.syncProgress = 0;
        promptAction.showToast({
          "message": "云空间存储空间不足，请前往\"设置-云空间\"管理",
          "duration": 2000
        });
        break;
      case 7:
        this.syncStatus = "未连接WLAN，与云空间同步已暂停";
        this.syncMessage = "未连接WLAN，请连接WLAN后重试";
        this.syncProgress = 0;
        promptAction.showToast({
          "message": "未连接WLAN，请连接WLAN后重试",
          "duration": 2000
        });
        break;
    }
  }
  async saveToDatabase() {
    let v0, v6 /*relationalStore*/, acc;
    if (!this.store) {
      return undefined;
    }
    acc = {
      "id": this.flightPlan.id,
      "flightNumber": this.flightPlan.flightNumber,
      "departure": this.flightPlan.departure,
      "destination": this.flightPlan.destination,
      "aircraft": this.flightPlan.aircraft,
      "altitude": this.flightPlan.altitude,
      "speed": this.flightPlan.speed,
      "route": this.flightPlan.route,
      "remarks": this.flightPlan.remarks,
      "createdAt": this.flightPlan.createdAt,
      "status": 0
    };
    try {
      v6 = new relationalStore.RdbPredicates("FlightPlan");
      v6.equalTo("id", this.flightPlan.id);
      v0 = await this.store.query(v6, ["id"]);
      v0.close();
      if (v0.rowCount > 0) {
        v6 = new relationalStore.RdbPredicates("FlightPlan");
        v6.equalTo("id", this.flightPlan.id);
        await this.store.update(acc, v6);
      } else {
        await this.store.insert("FlightPlan", acc);
      }
      this.triggerSync();
    } catch (catchAcc) {
      console.error("Save to database failed: " + JSON.stringify(catchAcc) + "");
    }
    return undefined;
  }
  async loadFlightPlansFromDB() {
    let v0, v5 /*relationalStore*/, v15;
    if (!this.store) {
      return undefined;
    }
    try {
      v5 = new relationalStore.RdbPredicates("FlightPlan");
      v5.orderByDesc("createdAt");
      v0 = await this.store.query(v5, ["id", "flightNumber", "departure", "destination", "aircraft", "altitude", "speed", "route", "remarks", "createdAt"]);
      if (!v0) {
        return undefined;
      }
      v15 = [];
      while (v0.goToNextRow()) {
        v15.push({
          "id": v0.getString(0),
          "flightNumber": v0.getString(1),
          "departure": v0.getString(2),
          "destination": v0.getString(3),
          "aircraft": v0.getString(4),
          "altitude": v0.getString(5),
          "speed": v0.getString(6),
          "route": v0.getString(7),
          "remarks": v0.getString(8),
          "createdAt": v0.getString(9)
        });
      }
      v0.close();
      this.historyPlans = v15;
      this.updateHistoryDataSource();
    } catch (catchAcc) {
      console.error("Load flight plans from DB failed: " + JSON.stringify(catchAcc) + "");
    }
    return undefined;
  }
  async triggerSync() {
    let acc;
    let local_1_0 = this;
    if (local_1_0.store) {
      try {
        acc = new Promise(function (p0, p1) {
          let local_2_1 = p0;
          let local_2_0 = p1;
          local_1_0.store.cloudSync(relationalStore.SyncMode.SYNC_MODE_TIME_FIRST, ["FlightPlan"], function () {}, function (p0) {
            if (p0) {
              console.error("Trigger sync failed: " + JSON.stringify(p0) + "");
              local_2_0(p0);
            } else {
              console.info("Trigger sync success.");
              local_2_1();
            }
          });
        });
        await acc;
      } catch (catchAcc) {
        console.error("Trigger sync error: " + JSON.stringify(catchAcc) + "");
      }
    }
    return undefined;
  }
  async manualSync() {
    let acc;
    let local_1_0 = this;
    if (!local_1_0.store) {
      promptAction.showToast({
        "message": "数据库未就绪",
        "duration": 3000
      });
      return undefined;
    }
    try {
      acc = new Promise(function (p0, p1) {
        let local_2_1 = p0;
        let local_2_0 = p1;
        local_1_0.store.cloudSync(relationalStore.SyncMode.SYNC_MODE_TIME_FIRST, ["FlightPlan"], function (p0) {
          local_1_0.syncProgress = p0.code === 0 ? 100 : 50;
          local_1_0.handleSyncStatus(p0.code);
        }, function (p0) {
          if (p0) {
            local_2_0(p0);
          } else {
            console.info("Manual sync success.");
            local_2_1();
          }
        });
      });
      await acc;
      await local_1_0.loadFlightPlansFromDB();
      promptAction.showToast({
        "message": "手动同步完成",
        "duration": 1000,
        "systemMaterial": new uiMaterial.ImmersiveMaterial({
          "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
        })
      });
    } catch (catchAcc) {
      console.error("Manual sync failed: " + JSON.stringify(catchAcc) + "");
      promptAction.showToast({
        "message": "同步失败: " + catchAcc.message + "",
        "duration": 3000,
        "systemMaterial": new uiMaterial.ImmersiveMaterial({
          "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
        })
      });
    }
    return undefined;
  }
  async deleteFromCloud(p0) {
    let v5 /*relationalStore*/;
    if (!this.store) {
      console.error("Database not initialized");
      return undefined;
    }
    try {
      v5 = new relationalStore.RdbPredicates("FlightPlan");
      v5.equalTo("id", p0);
      await this.store.delete(v5);
      await this.triggerSync();
      console.info("云端数据删除成功");
    } catch (catchAcc) {
      console.error("删除云端数据失败: " + JSON.stringify(catchAcc) + "");
    }
    return undefined;
  }
  getSyncStatusIcon() {
    switch (this.syncStatus) {
      case "已与云空间同步":
        return "󰊔";
      case "与云空间同步已暂停":
        return "󰊒";
      case "网络错误，与云空间同步已暂停":
        return "󰊠";
      default:
        return "󰊔";
    }
  }
  getSyncStatusColor() {
    switch (this.syncStatus) {
      case "已与云空间同步":
        return "#00cc66";
      case "与云空间同步已暂停":
        return "#ff9900";
      case "网络错误，与云空间同步已暂停":
        return "#ff3333";
      default:
        return "#007AFF";
    }
  }
  startLightAnimation() {
    let local_1_0 = this;
    local_1_0.lightAnimationTimer = setInterval(function () {
      if (Math.abs(local_1_0.resetButtonLightIntensity - local_1_0.resetButtonTargetIntensity) > 0.1) {
        local_1_0.resetButtonLightIntensity = local_1_0.resetButtonLightIntensity + (local_1_0.resetButtonTargetIntensity - local_1_0.resetButtonLightIntensity) * 0.1;
      } else {
        local_1_0.resetButtonLightIntensity = local_1_0.resetButtonTargetIntensity;
      }
      if (Math.abs(local_1_0.shareButtonLightIntensity - local_1_0.shareButtonTargetIntensity) > 0.1) {
        local_1_0.shareButtonLightIntensity = local_1_0.shareButtonLightIntensity + (local_1_0.shareButtonTargetIntensity - local_1_0.shareButtonLightIntensity) * 0.1;
      } else {
        local_1_0.shareButtonLightIntensity = local_1_0.shareButtonTargetIntensity;
      }
      local_1_0.generalLightIntensity = 5 + Math.sin(Date.now() / 1000) * 2;
    }, 16);
  }
  stopLightAnimation() {
    if (this.lightAnimationTimer) {
      clearInterval(this.lightAnimationTimer);
      this.lightAnimationTimer = null;
    }
  }
  async checkAgentSupport() {
    let v5 /*hilog*/;
    try {
      v5 = this.getUIContext();
      v5 = v5 == null ? undefined : v5.getHostContext();
      this.isAgentSupport = await this.controller.isAgentSupport(v5, this.agentId);
    } catch (catchAcc) {
      hilog.error(1, "AgentExample", "err code: " + catchAcc.code + ", message: " + catchAcc.message + "");
    }
    return undefined;
  }
  initAgentListeners() {
    if (this.controller !== null && this.controller !== undefined) {
      this.controller.on("agentDialogOpened", this.onAgentOpenedCallback);
    }
    if (this.controller !== null && this.controller !== undefined) {
      this.controller.on("agentDialogClosed", this.onAgentClosedCallback);
    }
  }
  setNavigationBarTransparent() {
    try {
      window.getLastWindow(getContext(this)).then(function (p0) {
        p0.setWindowSystemBarProperties({
          "navigationBarColor": "#00000000",
          "navigationBarContentColor": "#ffffffff"
        });
      });
    } catch (catchAcc) {
      console.error("设置导航栏透明失败:", catchAcc);
    }
  }
  async initPreferences() {
    try {
      this.preferences = await dataPreferences.getPreferences(getContext(), "FlightPlan");
      this.loadFlightPlan();
      this.loadHistoryPlans();
      this.loadBackgroundImage();
    } catch (catchAcc) {
      console.error("初始化存储失败:", catchAcc);
    }
    return undefined;
  }
  async manualSyncOnPageEnter() {
    let acc;
    let local_1_0 = this;
    if (!local_1_0.store) {
      promptAction.showToast({
        "message": "数据库未就绪",
        "duration": 3000
      });
      return undefined;
    }
    try {
      acc = new Promise(function (p0, p1) {
        let local_2_1 = p0;
        let local_2_0 = p1;
        local_1_0.store.cloudSync(relationalStore.SyncMode.SYNC_MODE_TIME_FIRST, ["FlightPlan"], function (p0) {
          local_1_0.syncProgress = p0.code === 0 ? 100 : 50;
          local_1_0.handleSyncStatus(p0.code);
        }, function (p0) {
          if (p0) {
            local_2_0(p0);
          } else {
            console.info("Manual sync on page enter success.");
            local_2_1();
          }
        });
      });
      await acc;
      await local_1_0.loadFlightPlansFromDB();
      promptAction.showToast({
        "message": "同步完成",
        "duration": 1000
      });
    } catch (catchAcc) {
      console.error("Manual sync on page enter failed: " + JSON.stringify(catchAcc) + "");
      promptAction.showToast({
        "message": "同步失败: " + catchAcc.message + "",
        "duration": 3000
      });
    }
    return undefined;
  }
  async initAntiPeepProtection() {
    try {
      if (await dlpAntiPeep.isDlpAntiPeepSwitchOn()) {
        console.info("Dlp anti-peep switch is ON");
        dlpAntiPeep.on("dlpAntiPeep", this.dlpAntiPeepCallback);
        this.antiPeepInitialized = true;
        this.windowId = (await window.getLastWindow(getContext(this))).getWindowProperties().id;
        if (dlpAntiPeep.getDlpAntiPeepInfo() === dlpAntiPeep.DlpAntiPeepStatus.HIDE) {
          console.info("Current dlp anti-peep status is HIDE");
          this.isPeeping = true;
          await this.setAntiPeepMaskLayer();
        }
      } else {
        console.info("Dlp anti-peep switch is OFF");
      }
    } catch (catchAcc) {
      console.error("Failed to initialize dlp anti-peep protection:", catchAcc);
    }
    return undefined;
  }
  async setAntiPeepMaskLayer() {
    if (this.windowId === -1) {
      console.warn("Window ID is not initialized");
      return undefined;
    }
    try {
      await dlpAntiPeep.setAntiPeepMaskLayer(this.windowId);
      console.info("Anti-peep mask layer set successfully");
    } catch (catchAcc) {
      console.error("Failed to set anti-peep mask layer:", catchAcc);
    }
    return undefined;
  }
  registerShareCallback() {
    try {
      harmonyShare.on("knockShare", this.shareCallback);
      this.shareCallbackRegistered = true;
      console.info("Share callback registered successfully");
    } catch (catchAcc) {
      console.error("Failed to register share callback:", catchAcc);
    }
  }
  registerKnockShareCallback() {
    try {
      harmonyShare.on("gesturesShare", this.knockShareCallback);
      this.knockShareCallbackRegistered = true;
      console.info("Knock share callback registered successfully");
    } catch (catchAcc) {
      console.error("Failed to register knock share callback:", catchAcc);
    }
  }
  copyPlanInfo(p0) {
    let v0 /*promptAction*/ = "航班号: " + p0.flightNumber + "\n起飞: " + p0.departure + " (" + this.getAirportName(p0.departure) + ")\n目的地: " + p0.destination + " (" + this.getAirportName(p0.destination) + ")\n机型: " + p0.aircraft + "\n巡航高度: " + p0.altitude + "ft\n巡航速度: " + p0.speed + "kts\n航路: " + p0.route + "\n备注: " + p0.remarks + "\n创建时间: " + p0.createdAt + "";
    try {
      v0 = pasteboard.createData(pasteboard.MIMETYPE_TEXT_PLAIN, v0);
      pasteboard.getSystemPasteboard().setData(v0);
      promptAction.showToast({
        "message": "计划信息已复制到剪贴板",
        "duration": 2000
      });
    } catch (catchAcc) {
      console.error("复制计划信息失败:", catchAcc);
      promptAction.showToast({
        "message": "复制失败，请重试",
        "duration": 2000
      });
    }
  }
  exportPlanAsText(p0) {
    let v0 /*promptAction*/ = "飞行计划详情\n\n航班号: " + p0.flightNumber + "\n起飞机场: " + p0.departure + " (" + this.getAirportName(p0.departure) + ")\n目的地机场: " + p0.destination + " (" + this.getAirportName(p0.destination) + ")\n机型: " + p0.aircraft + "\n巡航高度: " + p0.altitude + "ft\n巡航速度: " + p0.speed + "kts\n航路: " + p0.route + "\n备注: " + p0.remarks + "\n创建时间: " + p0.createdAt + "";
    try {
      v0 = pasteboard.createData(pasteboard.MIMETYPE_TEXT_PLAIN, v0);
      pasteboard.getSystemPasteboard().setData(v0);
      promptAction.showToast({
        "message": "计划已导出到剪贴板",
        "duration": 2000
      });
    } catch (catchAcc) {
      console.error("导出计划失败:", catchAcc);
      promptAction.showToast({
        "message": "导出失败，请重试",
        "duration": 2000
      });
    }
  }
  generateStars(p0) {
    return p0 ? "*".repeat(p0.length) : "";
  }
  async loadFlightPlan() {
    let v0;
    if (!this.preferences) {
      return undefined;
    }
    try {
      v0 = await this.preferences.get("currentFlightPlan", "");
      if (v0) {
        this.flightPlan = JSON.parse(v0);
      }
    } catch (catchAcc) {
      console.error("加载飞行计划失败:", catchAcc);
    }
    return undefined;
  }
  async saveFlightPlan() {
    let local_1_0 = this;
    if (!local_1_0.preferences) {
      return undefined;
    }
    try {
      local_1_0.flightPlan.createdAt = new Date().toLocaleString("zh-CN", {
        "year": "numeric",
        "month": "2-digit",
        "day": "2-digit",
        "hour": "2-digit",
        "minute": "2-digit"
      });
      if (!local_1_0.flightPlan.id) {
        local_1_0.flightPlan.id = Date.now().toString();
      }
      await local_1_0.addToHistory(local_1_0.flightPlan);
      await local_1_0.saveToDatabase();
      await local_1_0.loadHistoryPlans();
      local_1_0.isSaved = true;
      setTimeout(function () {
        local_1_0.isSaved = false;
      }, 2000);
      promptAction.showToast({
        "message": "飞行计划已保存",
        "duration": 2000
      });
    } catch (catchAcc) {
      console.error("保存飞行计划失败:", catchAcc);
      promptAction.showToast({
        "message": "保存失败，请重试",
        "duration": 2000
      });
    }
    return undefined;
  }
  async addToHistory(p0) {
    let v5, v7;
    let local_1_0 = p0;
    if (!this.preferences) {
      return undefined;
    }
    try {
      v5 = JSON.parse(await this.preferences.get("flightPlanHistory", "[]"));
      v7 = v5.findIndex(function (p0) {
        return p0.id === local_1_0.id;
      });
      if (v7 >= 0) {
        v5[v7] = {
          "id": local_1_0.id,
          "flightNumber": local_1_0.flightNumber,
          "departure": local_1_0.departure,
          "destination": local_1_0.destination,
          "aircraft": local_1_0.aircraft,
          "altitude": local_1_0.altitude,
          "speed": local_1_0.speed,
          "route": local_1_0.route,
          "remarks": local_1_0.remarks,
          "createdAt": local_1_0.createdAt
        };
      } else {
        v5.unshift({
          "id": local_1_0.id,
          "flightNumber": local_1_0.flightNumber,
          "departure": local_1_0.departure,
          "destination": local_1_0.destination,
          "aircraft": local_1_0.aircraft,
          "altitude": local_1_0.altitude,
          "speed": local_1_0.speed,
          "route": local_1_0.route,
          "remarks": local_1_0.remarks,
          "createdAt": local_1_0.createdAt
        });
        if (v5.length > 20) {
          v5 = v5.slice(0, 20);
        }
      }
      await this.preferences.put("flightPlanHistory", JSON.stringify(v5));
      await this.preferences.flush();
      this.historyPlans = v5;
      this.updateHistoryDataSource();
    } catch (catchAcc) {
      console.error("添加到历史记录失败:", catchAcc);
    }
    return undefined;
  }
  async loadHistoryPlans() {
    if (!this.preferences) {
      return undefined;
    }
    try {
      this.historyPlans = JSON.parse(await this.preferences.get("flightPlanHistory", "[]"));
      this.updateHistoryDataSource();
    } catch (catchAcc) {
      console.error("加载历史记录失败:", catchAcc);
      this.historyPlans = [];
    }
    return undefined;
  }
  updateHistoryDataSource() {
    this.historyDataSource = new LazyDataSource(this.historyPlans);
  }
  async deleteHistoryPlan(p0) {
    let acc;
    let local_1_0 = p0;
    if (!this.preferences) {
      return undefined;
    }
    try {
      acc = JSON.parse(await this.preferences.get("flightPlanHistory", "[]")).filter(function (p0) {
        return p0.id !== local_1_0;
      });
      await this.preferences.put("flightPlanHistory", JSON.stringify(acc));
      await this.preferences.flush();
      await this.deleteFromCloud(local_1_0);
      await this.loadHistoryPlans();
      promptAction.showToast({
        "message": "已删除飞行计划",
        "duration": 2000
      });
    } catch (catchAcc) {
      console.error("删除历史记录失败:", catchAcc);
      promptAction.showToast({
        "message": "删除失败，请重试",
        "duration": 2000
      });
    }
    return undefined;
  }
  async loadBackgroundImage() {
    let v0;
    if (!this.preferences) {
      return undefined;
    }
    try {
      v0 = await this.preferences.get("backgroundImage", "");
      if (v0) {
        this.backgroundUri = v0;
      }
    } catch (catchAcc) {
      console.error("加载背景图片失败:", catchAcc);
    }
    return undefined;
  }
  async saveBackgroundImage(p0) {
    if (!this.preferences) {
      return undefined;
    }
    try {
      await this.preferences.put("backgroundImage", p0);
      await this.preferences.flush();
      this.backgroundUri = p0;
    } catch (catchAcc) {
      console.error("保存背景图片失败:", catchAcc);
    }
    return undefined;
  }
  selectImageFromGallery() {
    let v1 /*photoAccessHelper*/, acc;
    let local_1_0 = this;
    try {
      v1 = new photoAccessHelper.PhotoSelectOptions();
      v1.MIMEType = photoAccessHelper.PhotoViewMIMETypes.IMAGE_TYPE;
      v1.maxSelectNumber = 1;
      v1 = new photoAccessHelper.PhotoViewPicker().select(v1);
      acc = v1.then(function (p0) {
        let v0;
        if (p0.photoUris && (v0 = 0, p0.photoUris.length > 0)) {
          v0 = p0.photoUris[v0];
          local_1_0.saveBackgroundImage(v0);
          v0 = "成功选择背景图片: " + v0 + "";
          console.info(v0);
        }
      });
      acc.catch(function (p0) {
        console.error("选择图片失败: " + p0.code + ", " + p0.message + "");
      });
    } catch (catchAcc) {
      console.error("选择图片出错: " + catchAcc.code + ", " + catchAcc.message + "");
    }
  }
  resetBackgroundImage() {
    this.backgroundUri = "";
    if (this.preferences) {
      this.preferences.delete("backgroundImage");
    }
  }
  submitFlightPlan() {
    console.log("提交飞行计划:", this.flightPlan);
    promptAction.showToast({
      "message": "飞行计划提交成功",
      "duration": 2000
    });
  }
  async shareFlightPlan() {
    try {
      if (!this.flightPlan.flightNumber && !this.flightPlan.departure) {
        if (!this.flightPlan.destination) {
          promptAction.showToast({
            "message": "没有飞行计划数据可分享",
            "duration": 2000
          });
          return undefined;
        }
      }
      promptAction.showToast({
        "message": "请将设备靠近另一台设备进行碰一碰/隔空手势分享\n接收方需安装LDP FLY EFB鸿蒙版2.0.0以上且支持碰一碰分享\n暂不支持同一华为账号设备进行碰一碰分享",
        "duration": 5000
      });
    } catch (catchAcc) {
      console.error("分享飞行计划失败:", catchAcc);
      promptAction.showToast({
        "message": "分享失败，请重试",
        "duration": 2000
      });
    }
    return undefined;
  }
  generateQRCodeContent() {
    if (!this.flightPlan.flightNumber && !this.flightPlan.departure) {
      if (!this.flightPlan.destination) {
        return "";
      }
    }
    return "https://system.ldpfly.cn/hmos/flightplan?data=" + encodeURIComponent(JSON.stringify({
      "flightNumber": this.flightPlan.flightNumber,
      "departure": this.flightPlan.departure,
      "destination": this.flightPlan.destination,
      "aircraft": this.flightPlan.aircraft,
      "altitude": this.flightPlan.altitude,
      "speed": this.flightPlan.speed,
      "route": this.flightPlan.route,
      "remarks": this.flightPlan.remarks
    }));
  }
  copyLinkToClipboard() {
    let v0 /*promptAction*/ = this.generateQRCodeContent();
    if (v0) {
      try {
        v0 = pasteboard.createData(pasteboard.MIMETYPE_TEXT_PLAIN, v0);
        pasteboard.getSystemPasteboard().setData(v0);
        promptAction.showToast({
          "message": "链接已复制到剪贴板",
          "duration": 2000
        });
      } catch (catchAcc) {
        console.error("复制到剪贴板失败:", catchAcc);
        promptAction.showToast({
          "message": "复制失败，请重试",
          "duration": 2000
        });
      }
    } else {
      promptAction.showToast({
        "message": "暂无链接可复制",
        "duration": 2000
      });
    }
  }
  loadPlanToEdit(p0) {
    this.flightPlan = {
      "id": p0.id,
      "flightNumber": p0.flightNumber,
      "departure": p0.departure,
      "destination": p0.destination,
      "aircraft": p0.aircraft,
      "altitude": p0.altitude,
      "speed": p0.speed,
      "route": p0.route,
      "remarks": p0.remarks,
      "createdAt": p0.createdAt
    };
    this.viewMode = "edit";
    this.segmentSelectedIndexes = [0];
    this.animateCardEntrance();
  }
  switchViewMode(p0) {
    let local_1_1 = this;
    let local_1_0 = p0;
    if (local_1_1.viewMode === local_1_0) {
      return;
    }
    local_1_1.isAnimating = true;
    local_1_1.getUIContext().animateTo({
      "duration": 300,
      "curve": Curve.EaseInOut
    }, function () {
      local_1_1.cardOpacity = 0;
    });
    setTimeout(function () {
      local_1_1.viewMode = local_1_0;
      if (local_1_0 === "history") {
        local_1_1.loadHistoryPlans();
        local_1_1.manualSyncOnPageEnter();
      }
      local_1_1.getUIContext().animateTo({
        "duration": 300,
        "curve": Curve.EaseInOut
      }, function () {
        local_1_1.cardOpacity = 1;
      });
      setTimeout(function () {
        local_1_1.isAnimating = false;
      }, 150);
    }, 150);
    return;
  }
  onSegmentSelectedIndexesChange() {
    if (this.segmentSelectedIndexes.length > 0) {
      this.switchViewMode(this.segmentSelectedIndexes[0] === 0 ? "edit" : "history");
    }
  }
  showBackgroundOptionsDialog() {
    let local_1_0 = this;
    local_1_0.showBackgroundOptions = true;
    setTimeout(function () {
      local_1_0.backgroundOptionsVisible = true;
    }, 10);
  }
  hideBackgroundOptionsDialog() {
    let local_1_0 = this;
    local_1_0.backgroundOptionsVisible = false;
    setTimeout(function () {
      local_1_0.showBackgroundOptions = false;
    }, 300);
  }
  clearInputFocus() {
    try {
      this.getUIContext().getFocusController().clearFocus();
      this.focusedInput = "";
      console.info("成功清除输入框焦点");
    } catch (catchAcc) {
      console.error("清除输入框焦点失败:", catchAcc);
    }
  }
  animateCardEntrance() {
    let local_1_0 = this;
    local_1_0.getUIContext().animateTo({
      "duration": 600,
      "curve": curves.springMotion(0.6, 0.7)
    }, function () {
      local_1_0.cardTranslateY = 0;
      local_1_0.cardOpacity = 1;
    });
  }
  getAirportName(p0) {
    return p0 ? local_0_1.get(p0.toUpperCase()) || "未知机场" : "未知机场";
  }
  StackBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.height(56);
      Row.width("100%");
      Row.justifyContent(FlexAlign.End);
      Row.padding({
        "right": 65
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isAgentSupport) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v0 /*FunctionComponent*/;
            if (p1) {
              v0 = new FunctionComponent(local_1_0, {
                "agentId": local_1_0.agentId,
                "controller": local_1_0.controller,
                "onError": function (p0) {
                  hilog.error(1, "AgentExample", "err: " + JSON.stringify(p0) + ", message: " + p0.message + "");
                }
              }, undefined, p0, function () {}, {
                "page": "entry/src/main/ets/pages/FlightPlanPage.ets",
                "line": 1765,
                "col": 9
              });
              ViewPU.create(v0);
              v0.paramsGenerator_ = function () {
                return {
                  "agentId": local_1_0.agentId,
                  "controller": local_1_0.controller,
                  "onError": function (p0) {
                    hilog.error(1, "AgentExample", "err: " + JSON.stringify(p0) + ", message: " + p0.message + "");
                  }
                };
              };
            } else {
              local_1_0.updateStateVarsOfChildByElmtId(p0, {});
            }
          }, {
            "name": "FunctionComponent"
          });
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Row.pop();
  }
  InputField(p0, p1, p2, p3, p4, p5, p6) {
    let local_1_6 = this;
    let local_1_0 = p0;
    let local_1_1 = p1;
    let local_1_2 = p2;
    let local_1_4 = p3;
    let local_1_3 = p4;
    let local_1_5 = p5;
    if (local_1_5 === undefined) {
      local_1_5 = false;
    }
    local_1_6.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 6
      });
      Column.width("100%");
      Column.margin({
        "bottom": 18
      });
    }, Column);
    local_1_6.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      Text.fontSize(13);
      Text.fontColor(local_0_0.textSecondary);
      Text.textAlign(TextAlign.Start);
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_6.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      TextInput.create({
        "text": local_1_1,
        "placeholder": local_1_2
      });
      TextInput.onChange(local_1_3);
      TextInput.placeholderColor("#666666");
      TextInput.fontColor(local_0_0.textPrimary);
      TextInput.backgroundColor(local_0_0.inputBg);
      TextInput.borderRadius(10);
      TextInput.width("100%");
      TextInput.height(45);
      TextInput.padding({
        "left": 12,
        "right": 12
      });
      TextInput.border({
        "width": 1,
        "color": "#333333",
        "style": BorderStyle.Solid
      });
      TextInput.onFocus(function () {
        local_1_6.focusedInput = local_1_4;
        local_1_6.getUIContext().animateTo({
          "duration": 300,
          "curve": curves.springMotion(0.4, 0.7)
        }, function () {});
      });
      TextInput.onBlur(function () {
        local_1_6.focusedInput = "";
      });
      v2 = local_1_5 ? new hdsEffect.HdsEffectBuilder().shaderEffect({
        "effectType": hdsEffect.EffectType.DUAL_EDGE_FLOW_LIGHT,
        "animation": {
          "duration": 4000,
          "iterations": -1,
          "autoPlay": true,
          "onFinish": function () {
            console.info("Succeeded in finishing dual edge flow light animation");
          }
        },
        "controller": local_1_6.flowLightController,
        "params": {
          "firstEdgeFlowLight": {
            "startPos": 0,
            "endPos": 1,
            "color": "#FF6B35"
          },
          "secondEdgeFlowLight": {
            "startPos": 0.5,
            "endPos": 1.5,
            "color": "#F7931E"
          }
        }
      }).buildEffect() : null;
      TextInput.visualEffect(v2);
    }, TextInput);
    Column.pop();
  }
  TextAreaField(p0, p1, p2, p3, p4, p5, p6) {
    let local_1_6 = this;
    let local_1_0 = p0;
    let local_1_1 = p1;
    let local_1_2 = p2;
    let local_1_4 = p3;
    let local_1_3 = p4;
    let local_1_5 = p5;
    if (local_1_5 === undefined) {
      local_1_5 = false;
    }
    local_1_6.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 6
      });
      Column.width("100%");
      Column.margin({
        "bottom": 18
      });
    }, Column);
    local_1_6.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      Text.fontSize(13);
      Text.fontColor(local_0_0.textSecondary);
      Text.textAlign(TextAlign.Start);
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_6.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      TextArea.create({
        "text": local_1_1,
        "placeholder": local_1_2
      });
      TextArea.onChange(local_1_3);
      TextArea.placeholderColor("#666666");
      TextArea.fontColor(local_0_0.textPrimary);
      TextArea.backgroundColor(local_0_0.inputBg);
      TextArea.borderRadius(10);
      TextArea.width("100%");
      TextArea.height(90);
      TextArea.padding({
        "left": 12,
        "right": 12,
        "top": 10,
        "bottom": 10
      });
      TextArea.border({
        "width": 1,
        "color": "#333333",
        "style": BorderStyle.Solid
      });
      TextArea.onFocus(function () {
        local_1_6.focusedInput = local_1_4;
        local_1_6.getUIContext().animateTo({
          "duration": 300,
          "curve": curves.springMotion(0.4, 0.7)
        }, function () {});
      });
      TextArea.onBlur(function () {
        local_1_6.focusedInput = "";
      });
      v2 = local_1_5 ? new hdsEffect.HdsEffectBuilder().shaderEffect({
        "effectType": hdsEffect.EffectType.DUAL_EDGE_FLOW_LIGHT,
        "animation": {
          "duration": 4000,
          "iterations": -1,
          "autoPlay": true,
          "onFinish": function () {
            console.info("Succeeded in finishing dual edge flow light animation");
          }
        },
        "controller": local_1_6.flowLightController,
        "params": {
          "firstEdgeFlowLight": {
            "startPos": 0,
            "endPos": 1,
            "color": "#FF6B35"
          },
          "secondEdgeFlowLight": {
            "startPos": 0.5,
            "endPos": 1.5,
            "color": "#F7931E"
          }
        }
      }).buildEffect() : null;
      TextArea.visualEffect(v2);
    }, TextArea);
    Column.pop();
  }
  RouteDisplay(p0, p1, p2) {
    let local_1_2 = this;
    let local_1_0 = p0;
    let local_1_1 = p1;
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Column.create();
    }, Column);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.justifyContent(FlexAlign.Center);
    }, Row);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      Text.fontSize(20);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor(local_0_0.textPrimary);
    }, Text);
    Text.pop();
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Text.create("  ⟶  ");
      Text.fontSize(20);
      Text.fontColor(local_0_0.buttonSuccess);
    }, Text);
    Text.pop();
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_1);
      Text.fontSize(20);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor(local_0_0.textPrimary);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.margin({
        "top": 6
      });
    }, Row);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.layoutWeight(1);
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_2.getAirportName(local_1_0));
      Text.fontSize(13);
      Text.fontColor(local_0_0.textSecondary);
    }, Text);
    Text.pop();
    Column.pop();
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.layoutWeight(1);
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_2.getAirportName(local_1_1));
      Text.fontSize(13);
      Text.fontColor(local_0_0.textSecondary);
    }, Text);
    Text.pop();
    Column.pop();
    Row.pop();
    Column.pop();
  }
  HistoryItem(p0, p1, p2) {
    let local_1_2 = this;
    let local_1_1 = p0;
    let local_1_0 = p1;
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 500,
        "curve": curves.springMotion(0.5, 0.7)
      });
      Column.width("100%");
      Column.backgroundColor("#1e1e1e99");
      Column.borderRadius(12);
      Column.backdropBlur(10);
      Column.padding(16);
      Column.margin({
        "bottom": 12
      });
      Column.translate({
        "y": local_1_2.cardTranslateY + local_1_0 * 10
      });
      Column.opacity(local_1_2.cardOpacity);
      globalThis.Context.animation(null);
      Column.bindContextMenu({
        "builder": function () {
          local_1_2.createHistoryItemMenu(local_1_1);
        }
      }, ResponseType.LongPress);
    }, Column);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
    }, Row);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.layoutWeight(1);
      Column.alignItems(HorizontalAlign.Start);
    }, Column);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_1.flightNumber) {
        local_1_2.ifElseBranchUpdateFunction(0, function () {
          local_1_2.observeComponentCreation2(function (p0, p1) {
            Text.create("" + local_1_1.flightNumber + "");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(local_0_0.textPrimary);
          }, Text);
          Text.pop();
        });
      } else {
        local_1_2.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_1_2.RouteDisplay.bind(local_1_2)(local_1_1.departure, local_1_1.destination);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_1.aircraft) {
        local_1_2.ifElseBranchUpdateFunction(0, function () {
          local_1_2.observeComponentCreation2(function (p0, p1) {
            Text.create("" + local_1_1.aircraft + "");
            Text.fontSize(13);
            Text.fontColor(local_0_0.textSecondary);
            Text.margin({
              "top": 8
            });
          }, Text);
          Text.pop();
        });
      } else {
        local_1_2.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Column.pop();
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.alignItems(HorizontalAlign.End);
    }, Column);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_1.createdAt);
      Text.fontSize(11);
      Text.fontColor("#888888");
    }, Text);
    Text.pop();
    Column.pop();
    Row.pop();
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.margin({
        "top": 15
      });
      Row.justifyContent(FlexAlign.End);
    }, Row);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("加载");
      Button.onClick(function () {
        local_1_2.loadPlanToEdit(local_1_1);
      });
      Button.fontSize(12);
      Button.fontColor(local_0_0.textPrimary);
      Button.backgroundColor(local_0_0.buttonInfo);
      Button.borderRadius(6);
      Button.width(60);
      Button.height(30);
    }, Button);
    Button.pop();
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("删除");
      Button.onClick(function () {
        local_1_2.deleteHistoryPlan(local_1_1.id);
      });
      Button.fontSize(12);
      Button.fontColor(local_0_0.textPrimary);
      Button.backgroundColor(local_0_0.buttonDanger);
      Button.borderRadius(6);
      Button.width(60);
      Button.height(30);
      Button.margin({
        "left": 10
      });
    }, Button);
    Button.pop();
    Row.pop();
    Column.pop();
  }
  createHistoryItemMenu(p0, p1) {
    let local_1_1 = this;
    let local_1_0 = p0;
    local_1_1.observeComponentCreation2(function (p0, p1) {
      Menu.create();
    }, Menu);
    local_1_1.observeComponentCreation2(function (p0, p1) {
      MenuItem.create({
        "symbolStartIcon": local_1_1.copyIconModifier,
        "content": "复制计划信息"
      });
      MenuItem.onClick(function () {
        local_1_1.copyPlanInfo(local_1_0);
      });
    }, MenuItem);
    MenuItem.pop();
    local_1_1.observeComponentCreation2(function (p0, p1) {
      MenuItem.create({
        "symbolStartIcon": local_1_1.editIconModifier,
        "content": "编辑计划"
      });
      MenuItem.onClick(function () {
        local_1_1.loadPlanToEdit(local_1_0);
      });
    }, MenuItem);
    MenuItem.pop();
    local_1_1.observeComponentCreation2(function (p0, p1) {
      MenuItem.create({
        "symbolStartIcon": local_1_1.exportIconModifier,
        "content": "导出为文本"
      });
      MenuItem.onClick(function () {
        local_1_1.exportPlanAsText(local_1_0);
      });
    }, MenuItem);
    MenuItem.pop();
    local_1_1.observeComponentCreation2(function (p0, p1) {
      MenuItem.create({
        "symbolStartIcon": local_1_1.deleteIconModifier,
        "content": "删除计划"
      });
      MenuItem.onClick(function () {
        local_1_1.deleteHistoryPlan(local_1_0.id);
      });
    }, MenuItem);
    MenuItem.pop();
    Menu.pop();
  }
  BackgroundOptions(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 300,
        "curve": curves.springMotion(0.5, 0.6)
      });
      Column.width("100%");
      Column.height("100%");
      Column.backgroundColor("#00000099");
      Column.opacity(local_1_0.backgroundOptionsVisible ? 1 : 0);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Blank.create();
      Blank.onClick(function () {
        local_1_0.hideBackgroundOptionsDialog();
      });
      Blank.backgroundColor("#00000000");
    }, Blank);
    Blank.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 300,
        "curve": curves.springMotion(0.5, 0.6)
      });
      Column.width("90%");
      Column.padding(20);
      Column.backgroundColor("#1e1e1e");
      Column.borderRadius(15);
      Column.backgroundBlurStyle(BlurStyle.BACKGROUND_THICK);
      Column.border({
        "width": 1,
        "color": "#333333",
        "style": BorderStyle.Solid
      });
      Column.scale({
        "x": local_1_0.backgroundOptionsVisible ? 1 : 0.8,
        "y": local_1_0.backgroundOptionsVisible ? 1 : 0.8
      });
      Column.opacity(local_1_0.backgroundOptionsVisible ? 1 : 0);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("背景设置");
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor(local_0_0.textPrimary);
      Text.margin({
        "bottom": 20
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("从相册选择");
      globalThis.Context.animation({
        "duration": 300,
        "curve": curves.springMotion(0.4, 0.7)
      });
      Button.onClick(function () {
        local_1_0.selectImageFromGallery();
        local_1_0.hideBackgroundOptionsDialog();
      });
      Button.fontSize(16);
      Button.fontColor(local_0_0.textPrimary);
      Button.backgroundColor(local_0_0.buttonSuccess);
      Button.borderRadius(10);
      Button.width("80%");
      Button.height(45);
      Button.margin({
        "bottom": 15
      });
      globalThis.Context.animation(null);
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("恢复默认背景");
      globalThis.Context.animation({
        "duration": 300,
        "curve": curves.springMotion(0.4, 0.7)
      });
      Button.onClick(function () {
        local_1_0.resetBackgroundImage();
        local_1_0.hideBackgroundOptionsDialog();
      });
      Button.fontSize(16);
      Button.fontColor(local_0_0.textPrimary);
      Button.backgroundColor(local_0_0.buttonDanger);
      Button.borderRadius(10);
      Button.width("80%");
      Button.height(45);
      globalThis.Context.animation(null);
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("取消");
      globalThis.Context.animation({
        "duration": 300,
        "curve": curves.springMotion(0.4, 0.7)
      });
      Button.onClick(function () {
        local_1_0.hideBackgroundOptionsDialog();
      });
      Button.fontSize(16);
      Button.fontColor(local_0_0.textPrimary);
      Button.backgroundColor(local_0_0.buttonInfo);
      Button.borderRadius(10);
      Button.width("80%");
      Button.height(45);
      Button.margin({
        "top": 20
      });
      globalThis.Context.animation(null);
    }, Button);
    Button.pop();
    Column.pop();
    Column.pop();
    Column.pop();
  }
  QRCodeSheetBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.backgroundColor({
        "id": 16777262,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Scroll.create();
      Scroll.width("100%");
      Scroll.height("100%");
      Scroll.scrollBar(BarState.Auto);
      Scroll.edgeEffect(EdgeEffect.Spring);
    }, Scroll);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
      Column.width("100%");
      Column.padding({
        "left": 20,
        "right": 20,
        "top": 20,
        "bottom": 10
      });
      Column.margin({
        "bottom": 10
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("碰一碰分享图标提示");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Medium);
      Text.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
      Text.textAlign(TextAlign.Center);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*KnockShareGuideIcon*/;
      if (p1) {
        v0 = new KnockShareGuideIcon(local_1_0, {}, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/FlightPlanPage.ets",
          "line": 2204,
          "col": 13
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {};
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {});
      }
    }, {
      "name": "KnockShareGuideIcon"
    });
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("飞行计划分享");
      Text.fontSize(20);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.margin({
        "top": 10,
        "bottom": 10
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("请将设备靠近另一台设备进行碰一碰/隔空手势分享");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.width("90%");
      Text.margin({
        "bottom": 10
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("采用App Linking技术，扫码后自动打开应用");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.width("90%");
      Text.margin({
        "bottom": 10
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("自定义预览图需要自定义背景图片");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.width("90%");
      Text.margin({
        "bottom": 20
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.generateQRCodeContent()) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Stack.create({
              "alignContent": Alignment.Center
            });
            globalThis.Context.animation({
              "duration": 500,
              "curve": curves.springMotion(0.6, 0.7)
            });
            Stack.width(200);
            Stack.height(200);
            Stack.margin({
              "bottom": 20
            });
            Stack.onClick(function () {
              local_1_0.copyLinkToClipboard();
            });
            globalThis.Context.animation(null);
          }, Stack);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            QRCode.create(local_1_0.generateQRCodeContent());
            QRCode.color(Color.Black);
            QRCode.backgroundColor(Color.White);
            QRCode.width(200);
            QRCode.height(200);
          }, QRCode);
          QRCode.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Image.create({
              "id": 16777362,
              "type": 20000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Image.width(40);
            Image.height(40);
            Image.backgroundColor(Color.White);
            Image.borderRadius(8);
          }, Image);
          Stack.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("暂无飞行计划数据");
            Text.fontSize(16);
            Text.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.margin({
              "bottom": 20
            });
          }, Text);
          Text.pop();
        });
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("航班: " + (local_1_0.flightPlan.flightNumber || "未指定") + " 从 " + local_1_0.flightPlan.departure + " 到 " + local_1_0.flightPlan.destination + "");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("90%");
      Text.textAlign(TextAlign.Center);
      Text.margin({
        "bottom": 5
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("点击二维码复制链接");
      Text.fontSize(12);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("90%");
      Text.textAlign(TextAlign.Center);
      Text.margin({
        "bottom": 20
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
      Column.width("100%");
      Column.padding({
        "left": 20,
        "right": 20,
        "top": 10,
        "bottom": 10
      });
      Column.margin({
        "bottom": 10
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*KnockShareGuideCard*/;
      if (p1) {
        v0 = new KnockShareGuideCard(local_1_0, {
          "cardSwiperResources": local_1_0.cardSwiperResources
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/FlightPlanPage.ets",
          "line": 2289,
          "col": 13
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "cardSwiperResources": local_1_0.cardSwiperResources
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {});
      }
    }, {
      "name": "KnockShareGuideCard"
    });
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("关闭");
      globalThis.Context.animation({
        "duration": 300,
        "curve": curves.springMotion(0.4, 0.7)
      });
      Button.onClick(function () {
        local_1_0.showQRCodeSheet = false;
      });
      Button.fontSize(16);
      Button.fontColor(Color.White);
      Button.backgroundColor(local_0_0.buttonInfo);
      Button.borderRadius(10);
      Button.width("80%");
      Button.height(45);
      Button.margin({
        "bottom": 20,
        "top": 10
      });
      globalThis.Context.animation(null);
    }, Button);
    Button.pop();
    Column.pop();
    Scroll.pop();
    Column.pop();
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*HdsNavigationTitleMode*/, v3, v4;
      HdsNavigation.create(new NavPathStack(), {
        "moduleName": "entry",
        "pagePath": "entry/src/main/ets/pages/FlightPlanPage",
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
        "title": null,
        "stackBuilder": null,
        "menu": null
      };
      v4 = {
        "mainTitle": local_1_0.viewMode === "edit" ? "飞行计划" : "历史计划"
      };
      v3.title = v4;
      v3.stackBuilder = function () {
        return local_1_0.StackBuilder();
      };
      v3.menu = {
        "value": [{
          "content": {
            "label": "保存",
            "icon": {
              "id": 125831133,
              "type": 40000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            },
            "action": function () {
              local_1_0.saveFlightPlan();
              local_1_0.manualSync();
            }
          }
        }]
      };
      v2.content = v3;
      v2.style = {
        "scrollEffectOpts": {
          "enableScrollEffect": false,
          "scrollEffectType": ScrollEffectType.GRADIENT_BLUR
        },
        "systemMaterialEffect": {
          "materialType": hdsMaterial.MaterialType.ADAPTIVE,
          "materialLevel": local_1_0.customMaterialLevel
        }
      };
      HdsNavigation.titleBar(v2);
      HdsNavigation.bindToScrollable([local_1_0.scrollerForScroll]);
      HdsNavigation.hideBackButton(false);
      HdsNavigation.titleMode(HdsNavigationTitleMode.MINI);
      HdsNavigation.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP, LayoutSafeAreaEdge.BOTTOM]);
    }, HdsNavigation);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Stack.create();
      Stack.width("100%");
      Stack.height("100%");
      Stack.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
      Stack.bindSheet({
        "value": local_1_0.showQRCodeSheet,
        "changeEvent": function (p0) {
          local_1_0.showQRCodeSheet = p0;
        }
      }, {
        "builder": function () {
          local_1_0.QRCodeSheetBuilder();
        }
      }, {
        "preferType": SheetType.CENTER,
        "detents": [SheetSize.MEDIUM],
        "dragBar": true,
        "showClose": true,
        "backgroundColor": Color.Transparent,
        "systemMaterial": new uiMaterial.ImmersiveMaterial({
          "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
        })
      });
      Stack.onClick(function () {
        local_1_0.clearInputFocus();
      });
    }, Stack);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.backgroundUri) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Image.create(local_1_0.backgroundUri);
            Image.objectFit(ImageFit.Cover);
            Image.width("100%");
            Image.height("100%");
            Image.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
            Image.zIndex(-1);
          }, Image);
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Rect.create();
            Rect.fill("#0a0a0a");
            Rect.width("100%");
            Rect.height("100%");
            Rect.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
            Rect.zIndex(-1);
          }, Rect);
        });
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Blank.create();
      Blank.height(120);
    }, Blank);
    Blank.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "top": 4,
        "bottom": 8
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.justifyContent(FlexAlign.Center);
      Row.width("100%");
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("同步状态: " + local_1_0.syncStatus + "");
      Text.fontSize(12);
      Text.fontColor(local_1_0.getSyncStatusColor());
      Text.onClick(function () {
        local_1_0.showSyncInfoDialog();
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.getSyncStatusIcon());
      Text.fontSize(16);
      Text.fontColor(local_1_0.getSyncStatusColor());
      Text.margin({
        "left": 6
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("如无法同步，请在设置-云空间重新启动应用云同步");
      Text.fontSize(10);
      Text.fontColor(local_0_0.textSecondary);
      Text.width("100%");
      Text.textAlign(TextAlign.Center);
      Text.margin({
        "top": 4
      });
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.margin({
        "top": 15,
        "bottom": 16
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      __Common__.create();
      globalThis.Context.animation({
        "duration": 300,
        "curve": curves.springMotion(0.4, 0.7)
      });
      __Common__.layoutWeight(1);
      __Common__.margin({
        "left": 20,
        "right": 10
      });
      globalThis.Context.animation(null);
    }, __Common__);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*SegmentButton*/;
      if (p1) {
        v0 = new SegmentButton(local_1_0, {
          "options": local_1_0.segmentOptions,
          "selectedIndexes": local_1_0.__segmentSelectedIndexes
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/FlightPlanPage.ets",
          "line": 2385,
          "col": 13
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "options": local_1_0.segmentOptions,
            "selectedIndexes": local_1_0.__segmentSelectedIndexes
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "options": local_1_0.segmentOptions
        });
      }
    }, {
      "name": "SegmentButton"
    });
    __Common__.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("背景");
      globalThis.Context.animation({
        "duration": 300,
        "curve": curves.springMotion(0.4, 0.7)
      });
      Button.onClick(function () {
        local_1_0.showBackgroundOptionsDialog();
      });
      Button.fontSize(14);
      Button.fontColor(local_0_0.textPrimary);
      Button.backgroundColor(local_0_0.buttonInfo);
      Button.borderRadius(8);
      Button.width(60);
      Button.height(36);
      Button.margin({
        "right": 20
      });
      globalThis.Context.animation(null);
    }, Button);
    Button.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.viewMode === "edit") {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          let v0, v2, v11;
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Scroll.create();
            globalThis.Context.animation({
              "duration": 500,
              "curve": curves.springMotion(0.5, 0.7)
            });
            Scroll.width("100%");
            Scroll.layoutWeight(1);
            Scroll.opacity(local_1_0.isAnimating ? 0 : 1);
            Scroll.translate({
              "x": local_1_0.pageTransitionOffset
            });
            globalThis.Context.animation(null);
          }, Scroll);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(function () {
              local_1_0.clearInputFocus();
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.flightPlan.flightNumber || local_1_0.flightPlan.departure || local_1_0.flightPlan.destination) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v2 /*hdsEffect*/;
                  Column.create();
                  globalThis.Context.animation({
                    "duration": 500,
                    "curve": curves.springMotion(0.5, 0.7)
                  });
                  v2 = new hdsEffect.HdsEffectBuilder().shaderEffect({
                    "effectType": hdsEffect.EffectType.DUAL_EDGE_FLOW_LIGHT,
                    "animation": {
                      "duration": 4000,
                      "iterations": -1,
                      "autoPlay": true,
                      "onFinish": function () {
                        console.info("Succeeded in finishing dual edge flow light animation");
                      }
                    },
                    "controller": local_1_0.flowLightController,
                    "params": {
                      "firstEdgeFlowLight": {
                        "startPos": 0,
                        "endPos": 1,
                        "color": "#1AD0F1"
                      },
                      "secondEdgeFlowLight": {
                        "startPos": 0.5,
                        "endPos": 1.5,
                        "color": "#FFA4E5"
                      }
                    }
                  }).buildEffect();
                  Column.visualEffect(v2);
                  Column.width("90%");
                  Column.padding(20);
                  Column.backgroundColor("#1e1e1e99");
                  Column.borderRadius(16);
                  Column.backdropBlur(10);
                  Column.margin({
                    "bottom": 20
                  });
                  Column.alignItems(HorizontalAlign.Center);
                  Column.translate({
                    "y": local_1_0.cardTranslateY
                  });
                  Column.opacity(local_1_0.cardOpacity);
                  globalThis.Context.animation(null);
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  Row.width("100%");
                  Row.justifyContent(FlexAlign.SpaceBetween);
                  Row.margin({
                    "bottom": 16
                  });
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("飞行计划概览");
                  Text.fontSize(16);
                  Text.fontWeight(FontWeight.Bold);
                  Text.fontColor(local_0_0.textPrimary);
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Blank.create();
                }, Blank);
                Blank.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  If.create();
                  if (local_1_0.flightPlan.createdAt) {
                    local_1_0.ifElseBranchUpdateFunction(0, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Text.create("" + local_1_0.flightPlan.createdAt + "");
                        Text.fontSize(12);
                        Text.fontColor("#888888");
                      }, Text);
                      Text.pop();
                    });
                  } else {
                    local_1_0.ifElseBranchUpdateFunction(1, function () {});
                  }
                }, If);
                If.pop();
                Row.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  Row.width("100%");
                  Row.margin({
                    "bottom": 16
                  });
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  If.create();
                  if (local_1_0.flightPlan.flightNumber) {
                    local_1_0.ifElseBranchUpdateFunction(0, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Text.create("" + local_1_0.flightPlan.flightNumber + "");
                        Text.fontSize(24);
                        Text.fontWeight(FontWeight.Bold);
                        Text.fontColor(local_0_0.buttonSuccess);
                      }, Text);
                      Text.pop();
                    });
                  } else {
                    local_1_0.ifElseBranchUpdateFunction(1, function () {});
                  }
                }, If);
                If.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  If.create();
                  if (local_1_0.flightPlan.aircraft) {
                    local_1_0.ifElseBranchUpdateFunction(0, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Text.create("" + local_1_0.flightPlan.aircraft + "");
                        Text.fontSize(16);
                        Text.fontColor(local_0_0.textSecondary);
                        Text.margin({
                          "left": 16
                        });
                      }, Text);
                      Text.pop();
                    });
                  } else {
                    local_1_0.ifElseBranchUpdateFunction(1, function () {});
                  }
                }, If);
                If.pop();
                Row.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  Column.width("100%");
                  Column.padding({
                    "top": 15,
                    "bottom": 15
                  });
                  Column.border({
                    "width": {
                      "top": 1,
                      "bottom": 1
                    },
                    "color": "#333333",
                    "style": BorderStyle.Solid
                  });
                  Column.margin({
                    "bottom": 16
                  });
                }, Column);
                local_1_0.RouteDisplay.bind(local_1_0)(local_1_0.flightPlan.departure, local_1_0.flightPlan.destination);
                Column.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  Row.width("100%");
                  Row.margin({
                    "bottom": 12
                  });
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  If.create();
                  if (local_1_0.flightPlan.altitude) {
                    local_1_0.ifElseBranchUpdateFunction(0, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        let acc = local_1_0.isPeeping ? local_1_0.generateStars(local_1_0.flightPlan.altitude + "ft") : local_1_0.flightPlan.altitude + "ft";
                        acc = "巡航高度: " + acc;
                        Text.create(acc + "");
                        Text.fontSize(14);
                        Text.fontColor(local_0_0.textPrimary);
                        Text.layoutWeight(1);
                      }, Text);
                      Text.pop();
                    });
                  } else {
                    local_1_0.ifElseBranchUpdateFunction(1, function () {});
                  }
                }, If);
                If.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  If.create();
                  if (local_1_0.flightPlan.speed) {
                    local_1_0.ifElseBranchUpdateFunction(0, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        let acc = local_1_0.isPeeping ? local_1_0.generateStars(local_1_0.flightPlan.speed + "kts") : local_1_0.flightPlan.speed + "kts";
                        acc = "巡航速度: " + acc;
                        Text.create(acc + "");
                        Text.fontSize(14);
                        Text.fontColor(local_0_0.textPrimary);
                        Text.layoutWeight(1);
                      }, Text);
                      Text.pop();
                    });
                  } else {
                    local_1_0.ifElseBranchUpdateFunction(1, function () {});
                  }
                }, If);
                If.pop();
                Row.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  If.create();
                  if (local_1_0.flightPlan.route) {
                    local_1_0.ifElseBranchUpdateFunction(0, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Row.create();
                        Row.width("100%");
                      }, Row);
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Text.create("航路:");
                        Text.fontSize(14);
                        Text.fontColor(local_0_0.textSecondary);
                        Text.width(40);
                      }, Text);
                      Text.pop();
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        let v2 /*Colors*/ = local_1_0.isPeeping ? local_1_0.generateStars(local_1_0.flightPlan.route) : local_1_0.flightPlan.route;
                        Text.create(v2);
                        Text.fontSize(14);
                        Text.fontColor(local_0_0.textPrimary);
                        Text.layoutWeight(1);
                        Text.textOverflow({
                          "overflow": TextOverflow.Ellipsis
                        });
                      }, Text);
                      Text.pop();
                      Row.pop();
                    });
                  } else {
                    local_1_0.ifElseBranchUpdateFunction(1, function () {});
                  }
                }, If);
                If.pop();
                Column.pop();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Column.create();
            globalThis.Context.animation({
              "duration": 500,
              "curve": curves.springMotion(0.5, 0.7)
            });
            Column.width("90%");
            Column.backgroundColor("#1e1e1e99");
            Column.borderRadius(12);
            Column.backdropBlur(10);
            Column.padding(16);
            Column.margin({
              "bottom": 16
            });
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "intensity": local_1_0.generalLightIntensity
              }
            }).buildEffect();
            Column.visualEffect(v2);
            Column.translate({
              "y": local_1_0.cardTranslateY
            });
            Column.opacity(local_1_0.cardOpacity);
            globalThis.Context.animation(null);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("基本信息");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(local_0_0.textPrimary);
            Text.width("100%");
            Text.padding({
              "left": 6
            });
            Text.margin({
              "bottom": 16
            });
          }, Text);
          Text.pop();
          v11 = function (p0) {
            local_1_0.flightPlan.flightNumber = p0;
          };
          local_1_0.InputField.bind(local_1_0)("航班号", local_1_0.flightPlan.flightNumber, "例如: CES1234", "flightNumber", v11, true);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create({
              "space": 12
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.layoutWeight(1);
          }, Column);
          v11 = function (p0) {
            local_1_0.flightPlan.departure = p0;
          };
          local_1_0.InputField.bind(local_1_0)("起飞机场", local_1_0.flightPlan.departure, "例如: ZSSS", "departure", v11);
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.layoutWeight(1);
          }, Column);
          v11 = function (p0) {
            local_1_0.flightPlan.destination = p0;
          };
          local_1_0.InputField.bind(local_1_0)("目的地机场", local_1_0.flightPlan.destination, "例如: ZBAA", "destination", v11);
          Column.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create({
              "space": 12
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.layoutWeight(1);
          }, Column);
          v11 = function (p0) {
            local_1_0.flightPlan.aircraft = p0;
          };
          local_1_0.InputField.bind(local_1_0)("机型", local_1_0.flightPlan.aircraft, "例如: A320", "aircraft", v11);
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.layoutWeight(1);
          }, Column);
          v0 = local_1_0.InputField.bind(local_1_0);
          v2 = local_1_0.isPeeping ? local_1_0.generateStars(local_1_0.flightPlan.altitude) : local_1_0.flightPlan.altitude;
          v0("巡航高度", v2, "例如: 35000", "altitude", function (p0) {
            local_1_0.flightPlan.altitude = p0;
          });
          Column.pop();
          Row.pop();
          v0 = local_1_0.InputField.bind(local_1_0);
          v2 = local_1_0.isPeeping ? local_1_0.generateStars(local_1_0.flightPlan.speed) : local_1_0.flightPlan.speed;
          v0("巡航速度", v2, "例如: 450", "speed", function (p0) {
            local_1_0.flightPlan.speed = p0;
          });
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Column.create();
            globalThis.Context.animation({
              "duration": 500,
              "curve": curves.springMotion(0.5, 0.7)
            });
            Column.width("90%");
            Column.backgroundColor("#1e1e1e99");
            Column.borderRadius(12);
            Column.backdropBlur(10);
            Column.padding(16);
            Column.margin({
              "bottom": 20
            });
            Column.shadow({
              "radius": 6,
              "color": "#000000",
              "offsetX": 0,
              "offsetY": 2
            });
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "intensity": local_1_0.generalLightIntensity
              }
            }).buildEffect();
            Column.visualEffect(v2);
            Column.translate({
              "y": local_1_0.cardTranslateY
            });
            Column.opacity(local_1_0.cardOpacity);
            globalThis.Context.animation(null);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("航路信息");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor(local_0_0.textPrimary);
            Text.width("100%");
            Text.padding({
              "left": 6
            });
            Text.margin({
              "bottom": 16
            });
          }, Text);
          Text.pop();
          v0 = local_1_0.TextAreaField.bind(local_1_0);
          v2 = local_1_0.isPeeping ? local_1_0.generateStars(local_1_0.flightPlan.route) : local_1_0.flightPlan.route;
          v0("航路", v2, "请输入航路点，用空格或连字符分隔", "route", function (p0) {
            local_1_0.flightPlan.route = p0;
          }, true);
          v11 = function (p0) {
            local_1_0.flightPlan.remarks = p0;
          };
          local_1_0.TextAreaField.bind(local_1_0)("备注信息", local_1_0.flightPlan.remarks, "请输入其他相关信息", "remarks", v11, true);
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create({
              "space": 15
            });
            Row.width("90%");
            Row.margin({
              "bottom": 25
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Button.createWithLabel("重置");
            globalThis.Context.animation({
              "duration": 300,
              "curve": curves.springMotion(0.4, 0.7)
            });
            Button.onClick(function () {
              local_1_0.flightPlan = {
                "id": "",
                "flightNumber": "",
                "departure": "",
                "destination": "",
                "aircraft": "",
                "altitude": "",
                "speed": "",
                "route": "",
                "remarks": "",
                "createdAt": ""
              };
            });
            Button.onTouch(function (p0) {
              if (p0.type === TouchType.Down) {
                local_1_0.resetButtonTargetIntensity = 3;
              } else if (p0.type === TouchType.Up) {
                local_1_0.resetButtonTargetIntensity = 0;
              }
            });
            Button.fontSize(15);
            Button.fontColor(local_0_0.textPrimary);
            Button.backgroundColor(local_0_0.buttonDanger);
            Button.borderRadius(8);
            Button.layoutWeight(1);
            Button.height(44);
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "color": "#FF9999",
                "intensity": local_1_0.resetButtonLightIntensity,
                "height": 100
              }
            }).buildEffect();
            Button.visualEffect(v2);
            globalThis.Context.animation(null);
          }, Button);
          Button.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Button.createWithLabel("分享");
            globalThis.Context.animation({
              "duration": 300,
              "curve": curves.springMotion(0.4, 0.7)
            });
            Button.onClick(function () {
              local_1_0.showQRCodeSheet = true;
            });
            Button.onTouch(function (p0) {
              if (p0.type === TouchType.Down) {
                local_1_0.shareButtonTargetIntensity = 3;
              } else if (p0.type === TouchType.Up) {
                local_1_0.shareButtonTargetIntensity = 0;
              }
            });
            Button.fontSize(15);
            Button.fontColor(local_0_0.textPrimary);
            Button.backgroundColor(local_0_0.buttonInfo);
            Button.borderRadius(8);
            Button.layoutWeight(1);
            Button.height(44);
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "color": "#99CCFF",
                "intensity": local_1_0.shareButtonLightIntensity,
                "height": 100
              }
            }).buildEffect();
            Button.visualEffect(v2);
            globalThis.Context.animation(null);
          }, Button);
          Button.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v0 /*SubmitDialogComponent*/;
            if (p1) {
              v0 = new SubmitDialogComponent(local_1_0, {}, undefined, p0, function () {}, {
                "page": "entry/src/main/ets/pages/FlightPlanPage.ets",
                "line": 2801,
                "col": 19
              });
              ViewPU.create(v0);
              v0.paramsGenerator_ = function () {
                return {};
              };
            } else {
              local_1_0.updateStateVarsOfChildByElmtId(p0, {});
            }
          }, {
            "name": "SubmitDialogComponent"
          });
          Row.pop();
          Column.pop();
          Scroll.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            globalThis.Context.animation({
              "duration": 500,
              "curve": curves.springMotion(0.5, 0.7)
            });
            Column.width("100%");
            Column.layoutWeight(1);
            Column.padding({
              "top": 0
            });
            Column.opacity(local_1_0.isAnimating ? 0 : 1);
            Column.translate({
              "x": local_1_0.pageTransitionOffset
            });
            globalThis.Context.animation(null);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.historyPlans.length === 0) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  Column.width("100%");
                  Column.height("100%");
                  Column.justifyContent(FlexAlign.Center);
                  Column.alignItems(HorizontalAlign.Center);
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("󰖯");
                  Text.fontSize(65);
                  Text.fontColor("#444444");
                  Text.margin({
                    "bottom": 25
                  });
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("暂无历史飞行计划");
                  Text.fontSize(19);
                  Text.fontWeight(FontWeight.Bold);
                  Text.fontColor(local_0_0.textSecondary);
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("创建的飞行计划会自动保存到这里");
                  Text.fontSize(14);
                  Text.fontColor("#888888");
                  Text.margin({
                    "top": 10
                  });
                }, Text);
                Text.pop();
                Column.pop();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Flex.create({
                    "direction": FlexDirection.Column
                  });
                  Flex.layoutWeight(1);
                  Flex.width("100%");
                }, Flex);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Scroll.create();
                  Scroll.layoutWeight(1);
                  Scroll.width("100%");
                }, Scroll);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  Column.width("90%");
                  Column.padding({
                    "bottom": 20
                  });
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  ForEach.create();
                  local_1_0.forEachUpdateFunction(p0, local_1_0.historyPlans, function (p0, p1) {
                    local_1_0.HistoryItem.bind(local_1_0)(p0, p1);
                  }, undefined, true, false);
                }, ForEach);
                ForEach.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  Column.width("100%");
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("没有更多历史记录了");
                  Text.width("100%");
                  Text.textAlign(TextAlign.Center);
                  Text.fontColor("#888888");
                  Text.fontSize(14);
                  Text.padding({
                    "top": 10,
                    "bottom": 10
                  });
                }, Text);
                Text.pop();
                Column.pop();
                Column.pop();
                Scroll.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Blank.create();
                  Blank.height(20);
                }, Blank);
                Blank.pop();
                Flex.pop();
              });
            }
          }, If);
          If.pop();
          Column.pop();
        });
      }
    }, If);
    If.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.showBackgroundOptions) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.BackgroundOptions.bind(local_1_0)();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Stack.pop();
    HdsNavigation.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new FlightPage(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/FlightPlanPage",
  "pageFullPath": "entry/src/main/ets/pages/FlightPlanPage",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
/*
* class name:L&entry/src/main/ets/pages/SystemInfoPage&;
* Source code created from a .abc file.
*/
import { HdsNavigation } from "@hms:hds.hdsBaseComponent";
import { HdsNavigationTitleMode } from "@hms:hds.hdsBaseComponent";
import { IconStyleMode } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import commentManager from "@hms:core.appgalleryservice.commentManager";
import deviceInfo from "@ohos:deviceInfo";
import { hdsEffect } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import pasteboard from "@ohos:pasteboard";
import promptAction from "@ohos:promptAction";
import router from "@ohos:router";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class SystemInfoPage extends ViewPU {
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
    v1.__systemInfo = new ObservedPropertySimplePU("正在获取系统信息...", v1, "systemInfo");
    v1.__appVersion = new ObservedPropertySimplePU("3.1.1.1110", v1, "appVersion");
    v1.__buildTime = new ObservedPropertySimplePU("2026-11-05", v1, "buildTime");
    v1.__deviceInfoStr = new ObservedPropertySimplePU("HarmonyOS Device", v1, "deviceInfoStr");
    v1.__platformVersion = new ObservedPropertySimplePU("HarmonyOS 7.0.0", v1, "platformVersion");
    v1.__displayVersion = new ObservedPropertySimplePU("", v1, "displayVersion");
    v1.__osFullName = new ObservedPropertySimplePU("", v1, "osFullName");
    v1.__versionId = new ObservedPropertySimplePU("", v1, "versionId");
    v1.__isExpanded = new ObservedPropertySimplePU(false, v1, "isExpanded");
    v1.__infoOpacity = new ObservedPropertySimplePU(0, v1, "infoOpacity");
    v1.__cardScale = new ObservedPropertySimplePU(0.8, v1, "cardScale");
    v1.__buttonScale = new ObservedPropertySimplePU(1, v1, "buttonScale");
    v1.__logoScale = new ObservedPropertySimplePU(1, v1, "logoScale");
    v1.__logoBrightness = new ObservedPropertySimplePU(1, v1, "logoBrightness");
    v1.__buttonTranslateY = new ObservedPropertySimplePU(20, v1, "buttonTranslateY");
    v1.__buttonOpacity = new ObservedPropertySimplePU(0, v1, "buttonOpacity");
    v1.__activeTab = new ObservedPropertySimplePU("basic", v1, "activeTab");
    v1.__headerOpacity = new ObservedPropertySimplePU(0, v1, "headerOpacity");
    v1.__headerTranslateY = new ObservedPropertySimplePU(-20, v1, "headerTranslateY");
    v1.__lastClickTime = new ObservedPropertySimplePU(0, v1, "lastClickTime");
    v1.__clickCount = new ObservedPropertySimplePU(0, v1, "clickCount");
    v1.__tabContentOpacity = new ObservedPropertySimplePU(1, v1, "tabContentOpacity");
    v1.__tabContentTranslateX = new ObservedPropertySimplePU(0, v1, "tabContentTranslateX");
    v1.__copyButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "copyButtonLightIntensity");
    v1.__supportButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "supportButtonLightIntensity");
    v1.__basicTabLightIntensity = new ObservedPropertySimplePU(0, v1, "basicTabLightIntensity");
    v1.__copyrightTabLightIntensity = new ObservedPropertySimplePU(0, v1, "copyrightTabLightIntensity");
    v1.__changelogTabLightIntensity = new ObservedPropertySimplePU(0, v1, "changelogTabLightIntensity");
    v1.__supportTabLightIntensity = new ObservedPropertySimplePU(0, v1, "supportTabLightIntensity");
    v1.__appVersionCardLightIntensity = new ObservedPropertySimplePU(0, v1, "appVersionCardLightIntensity");
    v1.__buildTimeCardLightIntensity = new ObservedPropertySimplePU(0, v1, "buildTimeCardLightIntensity");
    v1.__platformVersionCardLightIntensity = new ObservedPropertySimplePU(0, v1, "platformVersionCardLightIntensity");
    v1.__deviceInfoCardLightIntensity = new ObservedPropertySimplePU(0, v1, "deviceInfoCardLightIntensity");
    v1.__displayVersionCardLightIntensity = new ObservedPropertySimplePU(0, v1, "displayVersionCardLightIntensity");
    v1.__osFullNameCardLightIntensity = new ObservedPropertySimplePU(0, v1, "osFullNameCardLightIntensity");
    v1.__versionIdCardLightIntensity = new ObservedPropertySimplePU(0, v1, "versionIdCardLightIntensity");
    v1.__functionModuleItemLightIntensity = new ObservedPropertySimplePU(0, v1, "functionModuleItemLightIntensity");
    v1.__copyrightInfoItemLightIntensity = new ObservedPropertySimplePU(0, v1, "copyrightInfoItemLightIntensity");
    v1.__updateLogItemLightIntensity = new ObservedPropertySimplePU(0, v1, "updateLogItemLightIntensity");
    v1.scrollerForScroll = new Scroller();
    v1.__customMaterialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.EXQUISITE, v1, "customMaterialLevel");
    v1.__commentButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "commentButtonLightIntensity");
    v1.easterEggMessages = ["三千米的铁路只能带你走三千米，但是三千米的跑道能带你去任何地方  ——机械飞行师", "啊，1275！你是一个位移、速度、加速度、匀变速直线运动、抛物运动、圆周运动、简谐运动、力、重力、弹力、摩擦力、牛顿第一定律、牛顿第二定律、牛顿第三定律、合力、分力、力矩、功、功率、动能、重力势能、弹性势能、机械能守恒定律、动量、动量守恒定律、冲量、电荷、库仑定律、电场强度、电势、电势能、电容、电阻、电流、电压、欧姆定律、电功率、串联电路、并联电路、闭合电路、欧姆定律、磁场、磁感应强度、安培力、洛伦兹力、左手定则、右手定则、电磁感应、法拉第电磁感应定律、楞次定律、交变电流、分子、分子热运动、布朗运动、温度、内能、热量、比热容、热力学第一定律、热力学第二定律、压强、体积、温度、理想气体状态方程、光的直线传播、反射、折射、全反射、凸透镜、凹透镜、物距、像距、焦距、光的干涉、衍射、偏振、波、频率、波速、原子模型、电子、质子、中子、同位素、放射性元素、半衰期、核聚变、核裂变、质能方程、国际单位制、质量、时间、长度、牛顿、焦耳、自由落体实验、单摆、伽利略理想实验、奥斯特实验、法拉第电磁感应实验、光电效应。啊！"];
    v1.updateLogs = [{
      "version": "v2.0.0.127",
      "date": "2025-10-13",
      "changes": ["1.新增功能（这里就不写了喵）\n" + "2.修复已知问题"]
    }, {
      "version": "v1.4.2.105",
      "date": "2025-10-13",
      "changes": ["1.添加应用评论服务\n" + "2.修复已知问题"]
    }, {
      "version": "v1.4.1.112",
      "date": "2025-10-13",
      "changes": ["1.连飞地图优化显示\n" + "2.修复已知问题"]
    }, {
      "version": "v1.4.0.128",
      "date": "2025-10-13",
      "changes": ["1.新增活动报名等功能\n" + "2.UI界面动效更新"]
    }, {
      "version": "v1.3.1.152",
      "date": "2025-08-19",
      "changes": ["1.底部页签显示优化"]
    }, {
      "version": "v1.3.0.128",
      "date": "2025-08-19",
      "changes": ["1.添加个人主页查看，使用LDP FLY ADS登录"]
    }, {
      "version": "v1.2.1.520",
      "date": "2025-08-13",
      "changes": ["1.优化安装包大小，优化启动速度\n" + "2.应用市场宣传图更新"]
    }, {
      "version": "v1.2.0.135",
      "date": "2025-08-13",
      "changes": ["v1.2.0.135\n" + "新增：\n" + "应用更新内容介绍页（看着也不头晕喵~）\n" + "部分页面添加非线性动画喵~\n" + "修复：\n" + "[把空虫虫牢笼挂出版本号旁] 维修部持续放假喵～\n" + "优化：\n" + "依旧提升系统流畅度\n" + "\n" + "祝贺LDP FLY空天模拟飞行平台成立第1000天！！！"]
    }, {
      "version": "v1.1.4",
      "date": "2025-08-12",
      "changes": ["v1.1.4\n" + "新增：\n" + "应用启动介绍页喵！\n" + "设置页新增使用说明！[按着指南滚来滚去] 迷路时戳这里喵~\n" + "修复：\n" + "[尾巴卷着空bug清单蹦跳] 虫虫们还在度假喵~[举起粉肉垫发誓]\n" + "优化：\n" + "提升系统流畅度咕咕咕~"]
    }, {
      "version": "v1.1.3",
      "date": "2025-08-10",
      "changes": ["v1.1.3\n" + "新增：\n" + "应用启动介绍页喵！\n" + "唰啦清空所有应用数据痕迹喵~\n" + "部分界面添加了沉浸式浏览\n" + "修复：\n" + "[把空虫虫牢笼挂出版本号旁] 虫虫们还在度假喵~[举起粉肉垫发誓]\n" + "优化：\n" + "提升系统流畅度喵！\n" + "\n" + "(´･ω･)ﾉ 主人写的代码本来就像舔过的毛毛一样整齐喵！"]
    }, {
      "version": "v1.1.2",
      "date": "2025-08-06",
      "changes": ["新增：\n" + "飞行检查单功能喵！\n" + "不同尺寸的桌面卡片！戳戳会打开应用喵~\n" + "修复：\n" + "打瞌睡时压到键盘出现的气象解析问题\n" + "优化：\n" + "修复了部分小错误，提升系统流畅度喵！\n" + "\n" + "喵啊啊！更新日志写好啦！要给我罐头奖励吗喵？(眼睛闪闪发亮)\n" + "\n" + "(⁄ ⁄•⁄ω⁄•⁄ ⁄) 其实完全看不懂主人在说什么喵...但是假装努力了！"]
    }, {
      "version": "v1.1.0",
      "date": "2025-07-31",
      "changes": ["新增版权信息展示功能", "重构了系统信息获取逻辑", "增加了双击Logo显示彩蛋功能", "优化了页面动画效果"]
    }, {
      "version": "v1.0.0",
      "date": "2025-05-24",
      "changes": ["首次发布HarmonyOS版本", "实现了基本系统信息展示功能", "添加了设备信息获取模块", "完成了基础UI界面设计"]
    }];
    v1.setInitiallyProvidedValue(p1);
    v1.finalizeConstruction();
    return v1;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.systemInfo !== undefined) {
      this.systemInfo = p0.systemInfo;
    }
    if (p0.appVersion !== undefined) {
      this.appVersion = p0.appVersion;
    }
    if (p0.buildTime !== undefined) {
      this.buildTime = p0.buildTime;
    }
    if (p0.deviceInfoStr !== undefined) {
      this.deviceInfoStr = p0.deviceInfoStr;
    }
    if (p0.platformVersion !== undefined) {
      this.platformVersion = p0.platformVersion;
    }
    if (p0.displayVersion !== undefined) {
      this.displayVersion = p0.displayVersion;
    }
    if (p0.osFullName !== undefined) {
      this.osFullName = p0.osFullName;
    }
    if (p0.versionId !== undefined) {
      this.versionId = p0.versionId;
    }
    if (p0.isExpanded !== undefined) {
      this.isExpanded = p0.isExpanded;
    }
    if (p0.infoOpacity !== undefined) {
      this.infoOpacity = p0.infoOpacity;
    }
    if (p0.cardScale !== undefined) {
      this.cardScale = p0.cardScale;
    }
    if (p0.buttonScale !== undefined) {
      this.buttonScale = p0.buttonScale;
    }
    if (p0.logoScale !== undefined) {
      this.logoScale = p0.logoScale;
    }
    if (p0.logoBrightness !== undefined) {
      this.logoBrightness = p0.logoBrightness;
    }
    if (p0.buttonTranslateY !== undefined) {
      this.buttonTranslateY = p0.buttonTranslateY;
    }
    if (p0.buttonOpacity !== undefined) {
      this.buttonOpacity = p0.buttonOpacity;
    }
    if (p0.activeTab !== undefined) {
      this.activeTab = p0.activeTab;
    }
    if (p0.headerOpacity !== undefined) {
      this.headerOpacity = p0.headerOpacity;
    }
    if (p0.headerTranslateY !== undefined) {
      this.headerTranslateY = p0.headerTranslateY;
    }
    if (p0.lastClickTime !== undefined) {
      this.lastClickTime = p0.lastClickTime;
    }
    if (p0.clickCount !== undefined) {
      this.clickCount = p0.clickCount;
    }
    if (p0.tabContentOpacity !== undefined) {
      this.tabContentOpacity = p0.tabContentOpacity;
    }
    if (p0.tabContentTranslateX !== undefined) {
      this.tabContentTranslateX = p0.tabContentTranslateX;
    }
    if (p0.copyButtonLightIntensity !== undefined) {
      this.copyButtonLightIntensity = p0.copyButtonLightIntensity;
    }
    if (p0.supportButtonLightIntensity !== undefined) {
      this.supportButtonLightIntensity = p0.supportButtonLightIntensity;
    }
    if (p0.basicTabLightIntensity !== undefined) {
      this.basicTabLightIntensity = p0.basicTabLightIntensity;
    }
    if (p0.copyrightTabLightIntensity !== undefined) {
      this.copyrightTabLightIntensity = p0.copyrightTabLightIntensity;
    }
    if (p0.changelogTabLightIntensity !== undefined) {
      this.changelogTabLightIntensity = p0.changelogTabLightIntensity;
    }
    if (p0.supportTabLightIntensity !== undefined) {
      this.supportTabLightIntensity = p0.supportTabLightIntensity;
    }
    if (p0.appVersionCardLightIntensity !== undefined) {
      this.appVersionCardLightIntensity = p0.appVersionCardLightIntensity;
    }
    if (p0.buildTimeCardLightIntensity !== undefined) {
      this.buildTimeCardLightIntensity = p0.buildTimeCardLightIntensity;
    }
    if (p0.platformVersionCardLightIntensity !== undefined) {
      this.platformVersionCardLightIntensity = p0.platformVersionCardLightIntensity;
    }
    if (p0.deviceInfoCardLightIntensity !== undefined) {
      this.deviceInfoCardLightIntensity = p0.deviceInfoCardLightIntensity;
    }
    if (p0.displayVersionCardLightIntensity !== undefined) {
      this.displayVersionCardLightIntensity = p0.displayVersionCardLightIntensity;
    }
    if (p0.osFullNameCardLightIntensity !== undefined) {
      this.osFullNameCardLightIntensity = p0.osFullNameCardLightIntensity;
    }
    if (p0.versionIdCardLightIntensity !== undefined) {
      this.versionIdCardLightIntensity = p0.versionIdCardLightIntensity;
    }
    if (p0.functionModuleItemLightIntensity !== undefined) {
      this.functionModuleItemLightIntensity = p0.functionModuleItemLightIntensity;
    }
    if (p0.copyrightInfoItemLightIntensity !== undefined) {
      this.copyrightInfoItemLightIntensity = p0.copyrightInfoItemLightIntensity;
    }
    if (p0.updateLogItemLightIntensity !== undefined) {
      this.updateLogItemLightIntensity = p0.updateLogItemLightIntensity;
    }
    if (p0.scrollerForScroll !== undefined) {
      this.scrollerForScroll = p0.scrollerForScroll;
    }
    if (p0.customMaterialLevel !== undefined) {
      this.customMaterialLevel = p0.customMaterialLevel;
    }
    if (p0.commentButtonLightIntensity !== undefined) {
      this.commentButtonLightIntensity = p0.commentButtonLightIntensity;
    }
    if (p0.easterEggMessages !== undefined) {
      this.easterEggMessages = p0.easterEggMessages;
    }
    if (p0.updateLogs !== undefined) {
      this.updateLogs = p0.updateLogs;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__systemInfo.purgeDependencyOnElmtId(p0);
    this.__appVersion.purgeDependencyOnElmtId(p0);
    this.__buildTime.purgeDependencyOnElmtId(p0);
    this.__deviceInfoStr.purgeDependencyOnElmtId(p0);
    this.__platformVersion.purgeDependencyOnElmtId(p0);
    this.__displayVersion.purgeDependencyOnElmtId(p0);
    this.__osFullName.purgeDependencyOnElmtId(p0);
    this.__versionId.purgeDependencyOnElmtId(p0);
    this.__isExpanded.purgeDependencyOnElmtId(p0);
    this.__infoOpacity.purgeDependencyOnElmtId(p0);
    this.__cardScale.purgeDependencyOnElmtId(p0);
    this.__buttonScale.purgeDependencyOnElmtId(p0);
    this.__logoScale.purgeDependencyOnElmtId(p0);
    this.__logoBrightness.purgeDependencyOnElmtId(p0);
    this.__buttonTranslateY.purgeDependencyOnElmtId(p0);
    this.__buttonOpacity.purgeDependencyOnElmtId(p0);
    this.__activeTab.purgeDependencyOnElmtId(p0);
    this.__headerOpacity.purgeDependencyOnElmtId(p0);
    this.__headerTranslateY.purgeDependencyOnElmtId(p0);
    this.__lastClickTime.purgeDependencyOnElmtId(p0);
    this.__clickCount.purgeDependencyOnElmtId(p0);
    this.__tabContentOpacity.purgeDependencyOnElmtId(p0);
    this.__tabContentTranslateX.purgeDependencyOnElmtId(p0);
    this.__copyButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__supportButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__basicTabLightIntensity.purgeDependencyOnElmtId(p0);
    this.__copyrightTabLightIntensity.purgeDependencyOnElmtId(p0);
    this.__changelogTabLightIntensity.purgeDependencyOnElmtId(p0);
    this.__supportTabLightIntensity.purgeDependencyOnElmtId(p0);
    this.__appVersionCardLightIntensity.purgeDependencyOnElmtId(p0);
    this.__buildTimeCardLightIntensity.purgeDependencyOnElmtId(p0);
    this.__platformVersionCardLightIntensity.purgeDependencyOnElmtId(p0);
    this.__deviceInfoCardLightIntensity.purgeDependencyOnElmtId(p0);
    this.__displayVersionCardLightIntensity.purgeDependencyOnElmtId(p0);
    this.__osFullNameCardLightIntensity.purgeDependencyOnElmtId(p0);
    this.__versionIdCardLightIntensity.purgeDependencyOnElmtId(p0);
    this.__functionModuleItemLightIntensity.purgeDependencyOnElmtId(p0);
    this.__copyrightInfoItemLightIntensity.purgeDependencyOnElmtId(p0);
    this.__updateLogItemLightIntensity.purgeDependencyOnElmtId(p0);
    this.__customMaterialLevel.purgeDependencyOnElmtId(p0);
    this.__commentButtonLightIntensity.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__systemInfo.aboutToBeDeleted();
    this.__appVersion.aboutToBeDeleted();
    this.__buildTime.aboutToBeDeleted();
    this.__deviceInfoStr.aboutToBeDeleted();
    this.__platformVersion.aboutToBeDeleted();
    this.__displayVersion.aboutToBeDeleted();
    this.__osFullName.aboutToBeDeleted();
    this.__versionId.aboutToBeDeleted();
    this.__isExpanded.aboutToBeDeleted();
    this.__infoOpacity.aboutToBeDeleted();
    this.__cardScale.aboutToBeDeleted();
    this.__buttonScale.aboutToBeDeleted();
    this.__logoScale.aboutToBeDeleted();
    this.__logoBrightness.aboutToBeDeleted();
    this.__buttonTranslateY.aboutToBeDeleted();
    this.__buttonOpacity.aboutToBeDeleted();
    this.__activeTab.aboutToBeDeleted();
    this.__headerOpacity.aboutToBeDeleted();
    this.__headerTranslateY.aboutToBeDeleted();
    this.__lastClickTime.aboutToBeDeleted();
    this.__clickCount.aboutToBeDeleted();
    this.__tabContentOpacity.aboutToBeDeleted();
    this.__tabContentTranslateX.aboutToBeDeleted();
    this.__copyButtonLightIntensity.aboutToBeDeleted();
    this.__supportButtonLightIntensity.aboutToBeDeleted();
    this.__basicTabLightIntensity.aboutToBeDeleted();
    this.__copyrightTabLightIntensity.aboutToBeDeleted();
    this.__changelogTabLightIntensity.aboutToBeDeleted();
    this.__supportTabLightIntensity.aboutToBeDeleted();
    this.__appVersionCardLightIntensity.aboutToBeDeleted();
    this.__buildTimeCardLightIntensity.aboutToBeDeleted();
    this.__platformVersionCardLightIntensity.aboutToBeDeleted();
    this.__deviceInfoCardLightIntensity.aboutToBeDeleted();
    this.__displayVersionCardLightIntensity.aboutToBeDeleted();
    this.__osFullNameCardLightIntensity.aboutToBeDeleted();
    this.__versionIdCardLightIntensity.aboutToBeDeleted();
    this.__functionModuleItemLightIntensity.aboutToBeDeleted();
    this.__copyrightInfoItemLightIntensity.aboutToBeDeleted();
    this.__updateLogItemLightIntensity.aboutToBeDeleted();
    this.__customMaterialLevel.aboutToBeDeleted();
    this.__commentButtonLightIntensity.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get systemInfo() {
    return this.__systemInfo.get();
  }
  set systemInfo(p0) {
    this.__systemInfo.set(p0);
  }
  get appVersion() {
    return this.__appVersion.get();
  }
  set appVersion(p0) {
    this.__appVersion.set(p0);
  }
  get buildTime() {
    return this.__buildTime.get();
  }
  set buildTime(p0) {
    this.__buildTime.set(p0);
  }
  get deviceInfoStr() {
    return this.__deviceInfoStr.get();
  }
  set deviceInfoStr(p0) {
    this.__deviceInfoStr.set(p0);
  }
  get platformVersion() {
    return this.__platformVersion.get();
  }
  set platformVersion(p0) {
    this.__platformVersion.set(p0);
  }
  get displayVersion() {
    return this.__displayVersion.get();
  }
  set displayVersion(p0) {
    this.__displayVersion.set(p0);
  }
  get osFullName() {
    return this.__osFullName.get();
  }
  set osFullName(p0) {
    this.__osFullName.set(p0);
  }
  get versionId() {
    return this.__versionId.get();
  }
  set versionId(p0) {
    this.__versionId.set(p0);
  }
  get isExpanded() {
    return this.__isExpanded.get();
  }
  set isExpanded(p0) {
    this.__isExpanded.set(p0);
  }
  get infoOpacity() {
    return this.__infoOpacity.get();
  }
  set infoOpacity(p0) {
    this.__infoOpacity.set(p0);
  }
  get cardScale() {
    return this.__cardScale.get();
  }
  set cardScale(p0) {
    this.__cardScale.set(p0);
  }
  get buttonScale() {
    return this.__buttonScale.get();
  }
  set buttonScale(p0) {
    this.__buttonScale.set(p0);
  }
  get logoScale() {
    return this.__logoScale.get();
  }
  set logoScale(p0) {
    this.__logoScale.set(p0);
  }
  get logoBrightness() {
    return this.__logoBrightness.get();
  }
  set logoBrightness(p0) {
    this.__logoBrightness.set(p0);
  }
  get buttonTranslateY() {
    return this.__buttonTranslateY.get();
  }
  set buttonTranslateY(p0) {
    this.__buttonTranslateY.set(p0);
  }
  get buttonOpacity() {
    return this.__buttonOpacity.get();
  }
  set buttonOpacity(p0) {
    this.__buttonOpacity.set(p0);
  }
  get activeTab() {
    return this.__activeTab.get();
  }
  set activeTab(p0) {
    this.__activeTab.set(p0);
  }
  get headerOpacity() {
    return this.__headerOpacity.get();
  }
  set headerOpacity(p0) {
    this.__headerOpacity.set(p0);
  }
  get headerTranslateY() {
    return this.__headerTranslateY.get();
  }
  set headerTranslateY(p0) {
    this.__headerTranslateY.set(p0);
  }
  get lastClickTime() {
    return this.__lastClickTime.get();
  }
  set lastClickTime(p0) {
    this.__lastClickTime.set(p0);
  }
  get clickCount() {
    return this.__clickCount.get();
  }
  set clickCount(p0) {
    this.__clickCount.set(p0);
  }
  get tabContentOpacity() {
    return this.__tabContentOpacity.get();
  }
  set tabContentOpacity(p0) {
    this.__tabContentOpacity.set(p0);
  }
  get tabContentTranslateX() {
    return this.__tabContentTranslateX.get();
  }
  set tabContentTranslateX(p0) {
    this.__tabContentTranslateX.set(p0);
  }
  get copyButtonLightIntensity() {
    return this.__copyButtonLightIntensity.get();
  }
  set copyButtonLightIntensity(p0) {
    this.__copyButtonLightIntensity.set(p0);
  }
  get supportButtonLightIntensity() {
    return this.__supportButtonLightIntensity.get();
  }
  set supportButtonLightIntensity(p0) {
    this.__supportButtonLightIntensity.set(p0);
  }
  get basicTabLightIntensity() {
    return this.__basicTabLightIntensity.get();
  }
  set basicTabLightIntensity(p0) {
    this.__basicTabLightIntensity.set(p0);
  }
  get copyrightTabLightIntensity() {
    return this.__copyrightTabLightIntensity.get();
  }
  set copyrightTabLightIntensity(p0) {
    this.__copyrightTabLightIntensity.set(p0);
  }
  get changelogTabLightIntensity() {
    return this.__changelogTabLightIntensity.get();
  }
  set changelogTabLightIntensity(p0) {
    this.__changelogTabLightIntensity.set(p0);
  }
  get supportTabLightIntensity() {
    return this.__supportTabLightIntensity.get();
  }
  set supportTabLightIntensity(p0) {
    this.__supportTabLightIntensity.set(p0);
  }
  get appVersionCardLightIntensity() {
    return this.__appVersionCardLightIntensity.get();
  }
  set appVersionCardLightIntensity(p0) {
    this.__appVersionCardLightIntensity.set(p0);
  }
  get buildTimeCardLightIntensity() {
    return this.__buildTimeCardLightIntensity.get();
  }
  set buildTimeCardLightIntensity(p0) {
    this.__buildTimeCardLightIntensity.set(p0);
  }
  get platformVersionCardLightIntensity() {
    return this.__platformVersionCardLightIntensity.get();
  }
  set platformVersionCardLightIntensity(p0) {
    this.__platformVersionCardLightIntensity.set(p0);
  }
  get deviceInfoCardLightIntensity() {
    return this.__deviceInfoCardLightIntensity.get();
  }
  set deviceInfoCardLightIntensity(p0) {
    this.__deviceInfoCardLightIntensity.set(p0);
  }
  get displayVersionCardLightIntensity() {
    return this.__displayVersionCardLightIntensity.get();
  }
  set displayVersionCardLightIntensity(p0) {
    this.__displayVersionCardLightIntensity.set(p0);
  }
  get osFullNameCardLightIntensity() {
    return this.__osFullNameCardLightIntensity.get();
  }
  set osFullNameCardLightIntensity(p0) {
    this.__osFullNameCardLightIntensity.set(p0);
  }
  get versionIdCardLightIntensity() {
    return this.__versionIdCardLightIntensity.get();
  }
  set versionIdCardLightIntensity(p0) {
    this.__versionIdCardLightIntensity.set(p0);
  }
  get functionModuleItemLightIntensity() {
    return this.__functionModuleItemLightIntensity.get();
  }
  set functionModuleItemLightIntensity(p0) {
    this.__functionModuleItemLightIntensity.set(p0);
  }
  get copyrightInfoItemLightIntensity() {
    return this.__copyrightInfoItemLightIntensity.get();
  }
  set copyrightInfoItemLightIntensity(p0) {
    this.__copyrightInfoItemLightIntensity.set(p0);
  }
  get updateLogItemLightIntensity() {
    return this.__updateLogItemLightIntensity.get();
  }
  set updateLogItemLightIntensity(p0) {
    this.__updateLogItemLightIntensity.set(p0);
  }
  get customMaterialLevel() {
    return this.__customMaterialLevel.get();
  }
  set customMaterialLevel(p0) {
    this.__customMaterialLevel.set(p0);
  }
  get commentButtonLightIntensity() {
    return this.__commentButtonLightIntensity.get();
  }
  set commentButtonLightIntensity(p0) {
    this.__commentButtonLightIntensity.set(p0);
  }
  static getEntryName() {
    return "SystemInfoPage";
  }
  aboutToAppear() {
    let local_1_0 = this;
    local_1_0.loadSystemInfo();
    if (hdsMaterial.getSystemMaterialTypes().indexOf(hdsMaterial.MaterialType.IMMERSIVE) < 0) {
      local_1_0.customMaterialLevel = hdsMaterial.MaterialLevel.SMOOTH;
    }
    local_1_0.getUIContext().animateTo({
      "duration": 500,
      "curve": Curve.EaseOut
    }, function () {
      local_1_0.infoOpacity = 1;
      local_1_0.cardScale = 1;
      local_1_0.headerOpacity = 1;
      local_1_0.headerTranslateY = 0;
    });
    local_1_0.getUIContext().animateTo({
      "duration": 300,
      "curve": Curve.EaseOut,
      "delay": 600
    }, function () {
      local_1_0.buttonOpacity = 1;
      local_1_0.buttonTranslateY = 0;
    });
  }
  loadSystemInfo() {
    try {
      this.deviceInfoStr = deviceInfo.marketName;
      this.displayVersion = deviceInfo.displayVersion;
      this.osFullName = deviceInfo.osFullName;
      this.versionId = deviceInfo.versionId;
    } catch (catchAcc) {
      console.error("获取设备信息失败:", catchAcc);
      this.deviceInfoStr = "未知设备";
      this.displayVersion = "未知";
      this.osFullName = "未知";
      this.versionId = "未知";
    }
    this.systemInfo = "LDP FLY EFB系统信息\n\n应用版本: " + this.appVersion + "\n构建时间: " + this.buildTime + "\n平台版本: " + this.platformVersion + "\n设备型号: " + this.deviceInfoStr + "\n产品版本: " + this.displayVersion + "\n系统版本: " + this.osFullName + "\n版本ID: " + this.versionId + "\n\n功能模块:\n- 实时地图显示\n- 气象信息查询\n- ATIS自动播报\n- 管制员信息显示\n- 飞行员状态监控\n\n开发团队: LDP-Studio\n\n\n中华人民共和国版权局计算机软件著作权登记信息\n\n--------------------------------------\n\n软件名称：LDP FLY空天模拟飞行平台飞行控制信息系统\n软件简称：LDP FLY ADS\n软件版本：3.0.0\n权利取得方式：原始取得\n权利范围：全部权利\n登记号：2025SR0305519\n登记时间：2025年02月21日\n--------------------------------------\n根据《计算机软件保护条例》和《计算机软件著作权登记办法》的\n规定，经中国版权保护中心审核，对以上事项予以登记。\n";
  }
  copyToClipboard() {
    let v1 /*promptAction*/, v2 /*pasteboard*/;
    try {
      v1 = new Date();
      v2 = "" + v1.getFullYear() + "-" + String(v1.getMonth() + 1).padStart(2, "0") + "-" + String(v1.getDate()).padStart(2, "0") + " " + String(v1.getHours()).padStart(2, "0") + ":" + String(v1.getMinutes()).padStart(2, "0") + ":";
      v1 = v1.getSeconds();
      v1 = String(v1);
      v1 = v2 + v1.padStart.call(v1, 2, "0") + "";
      v1 = pasteboard.createData(pasteboard.MIMETYPE_TEXT_PLAIN, "LDP FLY EFB 鸿蒙版系统信息\n复制时间: " + v1 + "\n\n应用版本: " + this.appVersion + "\n构建时间: " + this.buildTime + "\n平台版本: " + this.platformVersion + "\n设备型号: " + this.deviceInfoStr + "\n产品版本: " + this.displayVersion + "\n系统版本: " + this.osFullName + "\n版本ID: " + this.versionId + "\n\n此信息可发送给开发者，用于问题反馈和bug修复");
      pasteboard.getSystemPasteboard().setData(v1);
      promptAction.showToast({
        "message": "系统信息已复制到剪贴板",
        "duration": 2000
      });
    } catch (catchAcc) {
      console.error("复制到剪贴板失败:", catchAcc);
      promptAction.showToast({
        "message": "复制失败: " + catchAcc,
        "duration": 2000
      });
    }
  }
  async showAppCommentDialog() {
    try {
      commentManager.showCommentDialog(this.getUIContext().getHostContext()).then(function () {
        console.log("succeeded in showing commentDialog.");
      }).catch(function (p0) {
        console.error("showCommentDialog failed, Code: " + p0.code + ", message: " + p0.message + "");
        promptAction.showToast({
          "message": "您已经评论过了，去应用市场看看吧！",
          "duration": 2000
        });
      });
    } catch (catchAcc) {
      console.error("showCommentDialog failed, Code: " + catchAcc.code + ", message: " + catchAcc.message + "");
      promptAction.showToast({
        "message": "您已经评论过了，去应用市场看看吧！",
        "duration": 2000
      });
    }
    return undefined;
  }
  navigateToSponsor() {
    router.pushUrl({
      "url": "pages/Zanzhu"
    });
  }
  startBrowsableAbility(p0, p1) {
    let acc = p0.startAbility({
      "action": "ohos.want.action.viewData",
      "entities": ["entity.system.browsable"],
      "uri": p1,
      "parameters": {
        "ohos.ability.params.showDefaultPicker": true
      }
    }).then(function () {
      console.log("Start browsableAbility successfully.");
    });
    acc.catch(function (p0) {
      console.error("Failed to startAbility. Code: " + p0.code + ", message: " + p0.message + "");
    });
  }
  onLogoClick() {
    let local_1_1 = this;
    let local_1_0 = new Date().getTime();
    if (local_1_0 - local_1_1.lastClickTime < 300) {
      local_1_1.showEasterEggMessage();
      local_1_1.clickCount = 0;
    } else {
      local_1_1.clickCount = local_1_1.clickCount + 1;
      local_1_1.lastClickTime = local_1_0;
      setTimeout(function () {
        if (local_1_1.lastClickTime === local_1_0) {
          local_1_1.clickCount = 0;
        }
      }, 300);
    }
  }
  showEasterEggMessage() {
    promptAction.showToast({
      "message": this.easterEggMessages[Math.floor(Math.random() * this.easterEggMessages.length)],
      "duration": 2000
    });
  }
  switchTab(p0) {
    let local_1_1 = this;
    let local_1_0 = p0;
    if (local_1_1.activeTab !== local_1_0) {
      local_1_1.getUIContext().animateTo({
        "duration": 300,
        "curve": Curve.EaseInOut
      }, function () {
        local_1_1.tabContentOpacity = 0;
        local_1_1.tabContentTranslateX = local_1_0 <= local_1_1.activeTab ? -20 : 20;
      });
      setTimeout(function () {
        local_1_1.getUIContext().animateTo({
          "duration": 300,
          "curve": Curve.EaseInOut
        }, function () {
          local_1_1.activeTab = local_1_0;
          local_1_1.tabContentOpacity = 1;
          local_1_1.tabContentTranslateX = 0;
        });
      }, 150);
    }
  }
  animateLightIntensity(p0, p1) {
    let local_1_0 = p0;
    let local_1_1 = p1;
    this.getUIContext().animateTo({
      "duration": 300,
      "curve": Curve.EaseInOut
    }, function () {
      local_1_0(local_1_1);
    });
  }
  FunctionModuleItem(p0, p1) {
    let local_1_1 = this;
    let local_1_0 = p0;
    local_1_1.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Row.create();
      Row.width("100%");
      Row.padding(5);
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_1.functionModuleItemLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Row.visualEffect(v2);
    }, Row);
    local_1_1.observeComponentCreation2(function (p0, p1) {
      Text.create("•");
      Text.fontSize(14);
      Text.fontColor("#66c2c2");
      Text.margin({
        "right": 5
      });
    }, Text);
    Text.pop();
    local_1_1.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      Text.fontSize(14);
      Text.fontColor("#dddddd");
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    Row.pop();
  }
  CopyrightInfoItem(p0, p1, p2) {
    let local_1_2 = this;
    let local_1_0 = p0;
    let local_1_1 = p1;
    local_1_2.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Row.create();
      Row.width("100%");
      Row.padding(10);
      Row.backgroundColor("#333333");
      Row.borderRadius(8);
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_2.copyrightInfoItemLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Row.visualEffect(v2);
    }, Row);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      Text.fontSize(14);
      Text.fontColor("#999999");
      Text.width("40%");
    }, Text);
    Text.pop();
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_1);
      Text.fontSize(14);
      Text.fontColor("#ffffff");
      Text.layoutWeight(1);
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    Row.pop();
  }
  InfoCard(p0, p1, p2, p3, p4, p5) {
    let local_1_5 = this;
    let local_1_3 = p0;
    let local_1_4 = p1;
    let local_1_2 = p2;
    let local_1_0 = p3;
    let local_1_1 = p4;
    local_1_5.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Column.create();
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut
      });
      Column.width("100%");
      Column.height(80);
      Column.backgroundColor("#333333");
      Column.borderRadius(12);
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
      Column.padding(10);
      Column.opacity(local_1_5.infoOpacity);
      Column.scale({
        "x": local_1_5.cardScale,
        "y": local_1_5.cardScale
      });
      Column.onTouch(function (p0) {
        if (p0.type === TouchType.Down && local_1_0) {
          local_1_0();
        } else if (p0.type === TouchType.Up && local_1_1) {
          local_1_1();
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_2,
          "height": 100
        }
      }).buildEffect();
      Column.visualEffect(v2);
      globalThis.Context.animation(null);
    }, Column);
    local_1_5.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_3);
      Text.fontSize(12);
      Text.fontColor("#aaaaaa");
      Text.fontWeight(FontWeight.Medium);
    }, Text);
    Text.pop();
    local_1_5.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_4);
      Text.fontSize(16);
      Text.fontColor("#ffffff");
      Text.fontWeight(FontWeight.Bold);
      Text.margin({
        "top": 5
      });
      Text.textAlign(TextAlign.Center);
    }, Text);
    Text.pop();
    Column.pop();
  }
  DetailInfoCard(p0, p1, p2, p3) {
    let local_1_3 = this;
    let local_1_0 = p0;
    let local_1_2 = p1;
    let local_1_1 = p2;
    local_1_3.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Row.create();
      Row.width("100%");
      Row.padding(10);
      Row.backgroundColor("#333333");
      Row.borderRadius(8);
      Row.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_3.animateLightIntensity(function (p0) {
            switch (local_1_0) {
              case "产品版本:":
                local_1_3.displayVersionCardLightIntensity = p0;
                break;
              case "系统版本:":
                local_1_3.osFullNameCardLightIntensity = p0;
                break;
              case "版本ID:":
                local_1_3.versionIdCardLightIntensity = p0;
                break;
            }
          }, 8);
        } else if (p0.type === TouchType.Up) {
          local_1_3.animateLightIntensity(function (p0) {
            switch (local_1_0) {
              case "产品版本:":
                local_1_3.displayVersionCardLightIntensity = p0;
                break;
              case "系统版本:":
                local_1_3.osFullNameCardLightIntensity = p0;
                break;
              case "版本ID:":
                local_1_3.versionIdCardLightIntensity = p0;
                break;
            }
          }, 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_1,
          "height": 100
        }
      }).buildEffect();
      Row.visualEffect(v2);
    }, Row);
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      Text.fontSize(14);
      Text.fontColor("#999999");
      Text.width("40%");
    }, Text);
    Text.pop();
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_2);
      Text.fontSize(14);
      Text.fontColor("#ffffff");
      Text.layoutWeight(1);
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    Row.pop();
  }
  UpdateLogItem(p0, p1) {
    let local_1_1 = this;
    let local_1_0 = p0;
    local_1_1.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Column.create();
      Column.width("100%");
      Column.padding(15);
      Column.backgroundColor("#333333");
      Column.borderRadius(12);
      Column.margin({
        "bottom": 10
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_1.updateLogItemLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Column.visualEffect(v2);
    }, Column);
    local_1_1.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.padding({
        "bottom": 5
      });
    }, Row);
    local_1_1.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.version);
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#66c2c2");
    }, Text);
    Text.pop();
    local_1_1.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.date);
      Text.fontSize(14);
      Text.fontColor("#999999");
      Text.margin({
        "left": 10
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_1_1.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_1.forEachUpdateFunction(p0, local_1_0.changes, function (p0) {
        let local_2_0 = p0;
        local_1_1.observeComponentCreation2(function (p0, p1) {
          Row.create();
          Row.width("100%");
          Row.padding({
            "bottom": 4
          });
        }, Row);
        local_1_1.observeComponentCreation2(function (p0, p1) {
          Text.create("•");
          Text.fontSize(14);
          Text.fontColor("#66c2c2");
          Text.margin({
            "right": 8
          });
        }, Text);
        Text.pop();
        local_1_1.observeComponentCreation2(function (p0, p1) {
          Text.create(local_2_0);
          Text.fontSize(14);
          Text.fontColor("#dddddd");
          Text.layoutWeight(1);
        }, Text);
        Text.pop();
        Row.pop();
      }, function (p0) {
        return p0;
      }, false, false);
    }, ForEach);
    ForEach.pop();
    Column.pop();
  }
  initialRender() {
    let v9, v10;
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*HdsNavigationTitleMode*/, v3;
      HdsNavigation.create(new NavPathStack(), {
        "moduleName": "entry",
        "pagePath": "entry/src/main/ets/pages/SystemInfoPage",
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
          "mainTitle": "系统信息"
        },
        "menu": null
      };
      v3.menu = {
        "value": [{
          "content": {
            "icon": {
              "id": 125831521,
              "type": 40000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            },
            "label": "应用市场评论",
            "type": IconStyleMode.SMALL,
            "action": function () {
              local_1_0.showAppCommentDialog();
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
      Scroll.create(local_1_0.scrollerForScroll);
      Scroll.clipContent(ContentClipMode.SAFE_AREA);
      Scroll.height("100%");
      Scroll.layoutWeight(1);
    }, Scroll);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 15
      });
      Column.padding({
        "left": 15,
        "right": 15,
        "bottom": 20
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Blank.create();
      Blank.height(90);
    }, Blank);
    Blank.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut
      });
      Column.width("100%");
      Column.backgroundColor("#262626");
      Column.borderRadius(15);
      Column.padding({
        "top": 20,
        "bottom": 20,
        "left": 15,
        "right": 15
      });
      Column.scale({
        "x": local_1_0.cardScale,
        "y": local_1_0.cardScale
      });
      Column.opacity(local_1_0.infoOpacity);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Image.create({
        "id": 16777365,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      globalThis.Context.animation({
        "duration": 300,
        "curve": Curve.EaseInOut
      });
      Image.width(80);
      Image.height(80);
      Image.autoResize(true);
      Image.margin({
        "bottom": 15
      });
      Image.scale({
        "x": local_1_0.logoScale,
        "y": local_1_0.logoScale
      });
      Image.brightness(local_1_0.logoBrightness);
      globalThis.Context.animation(null);
      Image.onClick(function () {
        local_1_0.onLogoClick();
      });
    }, Image);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("LDP FLY EFB鸿蒙版");
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut
      });
      Text.fontSize(24);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#ffffff");
      Text.margin({
        "bottom": 5
      });
      Text.opacity(local_1_0.infoOpacity);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("版本 " + local_1_0.appVersion + "");
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut
      });
      Text.fontSize(14);
      Text.fontColor("#999999");
      Text.margin({
        "bottom": 15
      });
      Text.opacity(local_1_0.infoOpacity);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("2025 HarmonyOS创新赛 AI智能创新奖\nHDC 2026鸿蒙星光大道展出应用\n央视新闻《鸿蒙脑洞大开麦》入选应用\nHDC 2026 HarmonyOS学生公开课展示应用\n华为开发者联盟码上创新开发者作品精选");
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut
      });
      Text.fontSize(14);
      Text.fontColor("#999999");
      Text.lineHeight(22);
      Text.textAlign(TextAlign.Center);
      Text.margin({
        "bottom": 10
      });
      Text.opacity(local_1_0.infoOpacity);
      Text.shaderStyle({
        "direction": GradientDirection.Right,
        "colors": [["#00ffff", 0], ["#0066ff", 0.5], ["#9900ff", 1]]
      });
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 5
      });
      Column.width("100%");
      Column.alignItems(HorizontalAlign.Center);
      Column.margin({
        "bottom": 15
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("粤ICP备2026002802号-2A");
      Text.fontSize(12);
      Text.fontColor("#999999");
      Text.onClick(function () {
        local_1_0.startBrowsableAbility(local_1_0.getUIContext().getHostContext(), "https://beian.miit.gov.cn/");
      });
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      GridRow.create({
        "columns": 2,
        "gutter": {
          "x": 10,
          "y": 10
        }
      });
      GridRow.width("100%");
    }, GridRow);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      GridCol.create({
        "span": 1
      });
    }, GridCol);
    v9 = function () {
      return local_1_0.animateLightIntensity(function (p0) {
        local_1_0.appVersionCardLightIntensity = p0;
        return p0;
      }, 8);
    };
    v10 = function () {
      return local_1_0.animateLightIntensity(function (p0) {
        local_1_0.appVersionCardLightIntensity = p0;
        return p0;
      }, 0);
    };
    local_1_0.InfoCard.bind(local_1_0)("应用版本", local_1_0.appVersion, local_1_0.appVersionCardLightIntensity, v9, v10);
    GridCol.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      GridCol.create({
        "span": 1
      });
    }, GridCol);
    v9 = function () {
      return local_1_0.animateLightIntensity(function (p0) {
        local_1_0.buildTimeCardLightIntensity = p0;
        return p0;
      }, 8);
    };
    v10 = function () {
      return local_1_0.animateLightIntensity(function (p0) {
        local_1_0.buildTimeCardLightIntensity = p0;
        return p0;
      }, 0);
    };
    local_1_0.InfoCard.bind(local_1_0)("构建时间", local_1_0.buildTime, local_1_0.buildTimeCardLightIntensity, v9, v10);
    GridCol.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      GridCol.create({
        "span": 1
      });
    }, GridCol);
    v9 = function () {
      return local_1_0.animateLightIntensity(function (p0) {
        local_1_0.platformVersionCardLightIntensity = p0;
        return p0;
      }, 8);
    };
    v10 = function () {
      return local_1_0.animateLightIntensity(function (p0) {
        local_1_0.platformVersionCardLightIntensity = p0;
        return p0;
      }, 0);
    };
    local_1_0.InfoCard.bind(local_1_0)("平台版本", local_1_0.platformVersion, local_1_0.platformVersionCardLightIntensity, v9, v10);
    GridCol.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      GridCol.create({
        "span": 1
      });
    }, GridCol);
    v9 = function () {
      return local_1_0.animateLightIntensity(function (p0) {
        local_1_0.deviceInfoCardLightIntensity = p0;
        return p0;
      }, 8);
    };
    v10 = function () {
      return local_1_0.animateLightIntensity(function (p0) {
        local_1_0.deviceInfoCardLightIntensity = p0;
        return p0;
      }, 0);
    };
    local_1_0.InfoCard.bind(local_1_0)("设备型号", local_1_0.deviceInfoStr, local_1_0.deviceInfoCardLightIntensity, v9, v10);
    GridCol.pop();
    GridRow.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      GridRow.create({
        "columns": 4,
        "gutter": {
          "x": 5,
          "y": 5
        }
      });
      GridRow.width("100%");
      GridRow.padding({
        "left": 15,
        "right": 15
      });
    }, GridRow);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      GridCol.create({
        "span": 1
      });
    }, GridCol);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("基本信息");
      Button.height(40);
      Button.backgroundColor(local_1_0.activeTab === "basic" ? "#66b2ff" : "#444444");
      Button.fontColor("#ffffff");
      Button.borderRadius(8);
      Button.onClick(function () {
        local_1_0.switchTab("basic");
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity(function (p0) {
            local_1_0.basicTabLightIntensity = p0;
            return p0;
          }, 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity(function (p0) {
            local_1_0.basicTabLightIntensity = p0;
            return p0;
          }, 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.basicTabLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    GridCol.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      GridCol.create({
        "span": 1
      });
    }, GridCol);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("版权信息");
      Button.height(40);
      Button.backgroundColor(local_1_0.activeTab === "copyright" ? "#66b2ff" : "#444444");
      Button.fontColor("#ffffff");
      Button.borderRadius(8);
      Button.onClick(function () {
        local_1_0.switchTab("copyright");
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity(function (p0) {
            local_1_0.copyrightTabLightIntensity = p0;
            return p0;
          }, 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity(function (p0) {
            local_1_0.copyrightTabLightIntensity = p0;
            return p0;
          }, 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.copyrightTabLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    GridCol.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      GridCol.create({
        "span": 1
      });
    }, GridCol);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("更新日志");
      Button.height(40);
      Button.backgroundColor(local_1_0.activeTab === "changelog" ? "#66b2ff" : "#444444");
      Button.fontColor("#ffffff");
      Button.borderRadius(8);
      Button.onClick(function () {
        local_1_0.switchTab("changelog");
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity(function (p0) {
            local_1_0.changelogTabLightIntensity = p0;
            return p0;
          }, 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity(function (p0) {
            local_1_0.changelogTabLightIntensity = p0;
            return p0;
          }, 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.changelogTabLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    GridCol.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      GridCol.create({
        "span": 1
      });
    }, GridCol);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("支持我们");
      Button.height(40);
      Button.backgroundColor(local_1_0.activeTab === "support" ? "#66b2ff" : "#444444");
      Button.fontColor("#ffffff");
      Button.borderRadius(8);
      Button.onClick(function () {
        local_1_0.navigateToSponsor();
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity(function (p0) {
            local_1_0.supportTabLightIntensity = p0;
            return p0;
          }, 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity(function (p0) {
            local_1_0.supportTabLightIntensity = p0;
            return p0;
          }, 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.supportTabLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    GridCol.pop();
    GridRow.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.backgroundColor("#262626");
      Column.borderRadius(15);
      Column.padding({
        "top": 5,
        "bottom": 15
      });
      Column.visibility(local_1_0.activeTab === "basic" ? Visibility.Visible : Visibility.None);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("详细系统信息");
      globalThis.Context.animation({
        "duration": 300,
        "curve": Curve.EaseInOut
      });
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#cccccc");
      Text.width("100%");
      Text.padding({
        "left": 15,
        "bottom": 10,
        "top": 10
      });
      Text.textAlign(TextAlign.Start);
      Text.opacity(local_1_0.activeTab === "basic" ? local_1_0.tabContentOpacity : 0);
      Text.translate({
        "x": local_1_0.activeTab === "basic" ? local_1_0.tabContentTranslateX : 0
      });
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
      Column.width("100%");
      Column.padding({
        "left": 15,
        "right": 15
      });
    }, Column);
    local_1_0.DetailInfoCard.bind(local_1_0)("产品版本:", local_1_0.displayVersion, local_1_0.displayVersionCardLightIntensity);
    local_1_0.DetailInfoCard.bind(local_1_0)("系统版本:", local_1_0.osFullName, local_1_0.osFullNameCardLightIntensity);
    local_1_0.DetailInfoCard.bind(local_1_0)("版本ID:", local_1_0.versionId, local_1_0.versionIdCardLightIntensity);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("功能模块");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#cccccc");
      Text.width("100%");
      Text.padding({
        "top": 15,
        "bottom": 10
      });
      Text.textAlign(TextAlign.Start);
      Text.padding({
        "left": 15
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 5
      });
      Column.width("100%");
      Column.padding({
        "left": 15,
        "right": 15,
        "bottom": 15
      });
    }, Column);
    local_1_0.FunctionModuleItem.bind(local_1_0)("实时地图显示");
    local_1_0.FunctionModuleItem.bind(local_1_0)("气象信息查询");
    local_1_0.FunctionModuleItem.bind(local_1_0)("ATIS自动播报");
    local_1_0.FunctionModuleItem.bind(local_1_0)("管制员信息显示");
    local_1_0.FunctionModuleItem.bind(local_1_0)("飞行员状态监控");
    local_1_0.FunctionModuleItem.bind(local_1_0)("飞行检查单");
    Column.pop();
    Column.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.backgroundColor("#262626");
      Column.borderRadius(15);
      Column.padding({
        "top": 5,
        "bottom": 15
      });
      Column.visibility(local_1_0.activeTab === "copyright" ? Visibility.Visible : Visibility.None);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("版权信息");
      globalThis.Context.animation({
        "duration": 300,
        "curve": Curve.EaseInOut
      });
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#cccccc");
      Text.width("100%");
      Text.padding({
        "left": 15,
        "bottom": 10,
        "top": 10
      });
      Text.textAlign(TextAlign.Start);
      Text.opacity(local_1_0.activeTab === "copyright" ? local_1_0.tabContentOpacity : 0);
      Text.translate({
        "x": local_1_0.activeTab === "copyright" ? local_1_0.tabContentTranslateX : 0
      });
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
      Column.width("100%");
      Column.padding({
        "left": 15,
        "right": 15,
        "bottom": 15
      });
    }, Column);
    local_1_0.CopyrightInfoItem.bind(local_1_0)("作者:", "CAPTAIN 1275");
    local_1_0.CopyrightInfoItem.bind(local_1_0)("联系方式:", "邮箱captain1275@163.com");
    local_1_0.CopyrightInfoItem.bind(local_1_0)("抖音:", "CAPTAIN 1275");
    local_1_0.CopyrightInfoItem.bind(local_1_0)("用户QQ群:", "1061120478");
    Column.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.backgroundColor("#262626");
      Column.borderRadius(15);
      Column.padding({
        "top": 5,
        "bottom": 15
      });
      Column.visibility(local_1_0.activeTab === "changelog" ? Visibility.Visible : Visibility.None);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("更新日志");
      globalThis.Context.animation({
        "duration": 300,
        "curve": Curve.EaseInOut
      });
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#cccccc");
      Text.width("100%");
      Text.padding({
        "left": 15,
        "bottom": 10,
        "top": 10
      });
      Text.textAlign(TextAlign.Start);
      Text.opacity(local_1_0.activeTab === "changelog" ? local_1_0.tabContentOpacity : 0);
      Text.translate({
        "x": local_1_0.activeTab === "changelog" ? local_1_0.tabContentTranslateX : 0
      });
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 5
      });
      Column.width("100%");
      Column.padding({
        "left": 15,
        "right": 15,
        "bottom": 15
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_0.forEachUpdateFunction(p0, local_1_0.updateLogs, function (p0) {
        local_1_0.UpdateLogItem.bind(local_1_0)(p0);
      }, function (p0) {
        return p0.version;
      }, false, false);
    }, ForEach);
    ForEach.pop();
    Column.pop();
    Column.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.padding({
        "left": 15,
        "right": 15,
        "bottom": 20
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("复制信息");
      globalThis.Context.animation({
        "duration": 300,
        "curve": Curve.EaseOut
      });
      Button.layoutWeight(1);
      Button.height(45);
      Button.backgroundColor("#333333");
      Button.fontColor("#ffffff");
      Button.borderRadius(12);
      Button.onClick(function () {
        local_1_0.copyToClipboard();
      });
      Button.opacity(local_1_0.buttonOpacity);
      Button.translate({
        "y": local_1_0.buttonTranslateY
      });
      globalThis.Context.animation(null);
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity(function (p0) {
            local_1_0.copyButtonLightIntensity = p0;
            return p0;
          }, 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity(function (p0) {
            local_1_0.copyButtonLightIntensity = p0;
            return p0;
          }, 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.copyButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    Row.pop();
    Column.pop();
    Scroll.pop();
    HdsNavigation.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new SystemInfoPage(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/SystemInfoPage",
  "pageFullPath": "entry/src/main/ets/pages/SystemInfoPage",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
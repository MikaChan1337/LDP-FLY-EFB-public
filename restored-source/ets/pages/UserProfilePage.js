/*
* class name:L&entry/src/main/ets/pages/UserProfilePage&;
* Source code created from a .abc file.
*/
import { HdsNavigation } from "@hms:hds.hdsBaseComponent";
import { HdsNavigationTitleMode } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import deviceInfo from "@ohos:deviceInfo";
import dlpAntiPeep from "@hms:security.dlpAntiPeep";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import hilog from "@ohos:hilog";
import http from "@ohos:net.http";
import notificationManager from "@ohos:notificationManager";
import photoAccessHelper from "@ohos:file.photoAccessHelper";
import preferences from "@ohos:data.preferences";
import promptAction from "@ohos:promptAction";
import router from "@ohos:router";
import scanBarcode from "@hms:core.scan.scanBarcode";
import scanCore from "@hms:core.scan.scanCore";
import window from "@ohos:window";
let local_0_0 = undefined;
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
local_0_0 = {
  NONE: 0,
  0: "NONE",
  ACTIVITY_HISTORY: 1,
  1: "ACTIVITY_HISTORY",
  SCAN_LOGIN: 2,
  2: "SCAN_LOGIN"
};
class UserProfilePage extends ViewPU {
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
    local_1_0.__userNickname = new ObservedPropertySimplePU("未登录", local_1_0, "userNickname");
    local_1_0.__userAvatarUrl = new ObservedPropertySimplePU("", local_1_0, "userAvatarUrl");
    local_1_0.__userQQ = new ObservedPropertySimplePU("", local_1_0, "userQQ");
    local_1_0.__loginTime = new ObservedPropertySimplePU("", local_1_0, "loginTime");
    local_1_0.__isUserLoggedIn = new ObservedPropertySimplePU(false, local_1_0, "isUserLoggedIn");
    local_1_0.__userProfileAnimation = new ObservedPropertySimplePU(false, local_1_0, "userProfileAnimation");
    local_1_0.__backgroundUri = new ObservedPropertySimplePU("", local_1_0, "backgroundUri");
    local_1_0.__userFlightTime = new ObservedPropertySimplePU(0, local_1_0, "userFlightTime");
    local_1_0.__userAtcTime = new ObservedPropertySimplePU(0, local_1_0, "userAtcTime");
    local_1_0.__userPermissions = new ObservedPropertyObjectPU([], local_1_0, "userPermissions");
    local_1_0.__activityHistory = new ObservedPropertyObjectPU([], local_1_0, "activityHistory");
    local_1_0.__isLoadingHistory = new ObservedPropertySimplePU(false, local_1_0, "isLoadingHistory");
    local_1_0.__isPeeping = new ObservedPropertySimplePU(false, local_1_0, "isPeeping");
    local_1_0.__showSheet = new ObservedPropertySimplePU(false, local_1_0, "showSheet");
    local_1_0.__currentSheetType = new ObservedPropertySimplePU(local_0_0.NONE, local_1_0, "currentSheetType");
    local_1_0.__scanLoginUser = new ObservedPropertyObjectPU({
      "callsign": "",
      "avatarUrl": ""
    }, local_1_0, "scanLoginUser");
    local_1_0.__scanLoginToken = new ObservedPropertySimplePU("", local_1_0, "scanLoginToken");
    local_1_0.__sheetHeight = new ObservedPropertySimplePU(300, local_1_0, "sheetHeight");
    local_1_0.__isHuaweiLoggedIn = new ObservedPropertySimplePU(false, local_1_0, "isHuaweiLoggedIn");
    local_1_0.__huaweiAvatar = new ObservedPropertySimplePU("", local_1_0, "huaweiAvatar");
    local_1_0.__customMaterialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.EXQUISITE, local_1_0, "customMaterialLevel");
    local_1_0.userCallsign = "";
    local_1_0.windowId = -1;
    local_1_0.__pilotActivityCount = new ObservedPropertySimplePU(0, local_1_0, "pilotActivityCount");
    local_1_0.__atcActivityCount = new ObservedPropertySimplePU(0, local_1_0, "atcActivityCount");
    local_1_0.__subscriptionItems = new ObservedPropertyObjectPU([], local_1_0, "subscriptionItems");
    local_1_0.__subscriptionLoading = new ObservedPropertySimplePU(false, local_1_0, "subscriptionLoading");
    local_1_0.__homeMapWebMode = new ObservedPropertySimplePU(false, local_1_0, "homeMapWebMode");
    local_1_0.scrollerForScroll = new Scroller();
    local_1_0.dlpAntiPeepCallback = async function (p0) {
      if (p0 === dlpAntiPeep.DlpAntiPeepStatus.PASS) {
        console.info("DlpAntiPeepStatus is PASS.");
        local_1_0.isPeeping = false;
      } else if (p0 === dlpAntiPeep.DlpAntiPeepStatus.HIDE) {
        console.info("DlpAntiPeepStatus is HIDE.");
        local_1_0.isPeeping = true;
        await local_1_0.setAntiPeepMaskLayer();
      }
      return undefined;
    };
    local_1_0.setInitiallyProvidedValue(p1);
    local_1_0.finalizeConstruction();
    return local_1_0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.userNickname !== undefined) {
      this.userNickname = p0.userNickname;
    }
    if (p0.userAvatarUrl !== undefined) {
      this.userAvatarUrl = p0.userAvatarUrl;
    }
    if (p0.userQQ !== undefined) {
      this.userQQ = p0.userQQ;
    }
    if (p0.loginTime !== undefined) {
      this.loginTime = p0.loginTime;
    }
    if (p0.isUserLoggedIn !== undefined) {
      this.isUserLoggedIn = p0.isUserLoggedIn;
    }
    if (p0.userProfileAnimation !== undefined) {
      this.userProfileAnimation = p0.userProfileAnimation;
    }
    if (p0.backgroundUri !== undefined) {
      this.backgroundUri = p0.backgroundUri;
    }
    if (p0.userFlightTime !== undefined) {
      this.userFlightTime = p0.userFlightTime;
    }
    if (p0.userAtcTime !== undefined) {
      this.userAtcTime = p0.userAtcTime;
    }
    if (p0.userPermissions !== undefined) {
      this.userPermissions = p0.userPermissions;
    }
    if (p0.activityHistory !== undefined) {
      this.activityHistory = p0.activityHistory;
    }
    if (p0.isLoadingHistory !== undefined) {
      this.isLoadingHistory = p0.isLoadingHistory;
    }
    if (p0.isPeeping !== undefined) {
      this.isPeeping = p0.isPeeping;
    }
    if (p0.showSheet !== undefined) {
      this.showSheet = p0.showSheet;
    }
    if (p0.currentSheetType !== undefined) {
      this.currentSheetType = p0.currentSheetType;
    }
    if (p0.scanLoginUser !== undefined) {
      this.scanLoginUser = p0.scanLoginUser;
    }
    if (p0.scanLoginToken !== undefined) {
      this.scanLoginToken = p0.scanLoginToken;
    }
    if (p0.sheetHeight !== undefined) {
      this.sheetHeight = p0.sheetHeight;
    }
    if (p0.isHuaweiLoggedIn !== undefined) {
      this.isHuaweiLoggedIn = p0.isHuaweiLoggedIn;
    }
    if (p0.huaweiAvatar !== undefined) {
      this.huaweiAvatar = p0.huaweiAvatar;
    }
    if (p0.customMaterialLevel !== undefined) {
      this.customMaterialLevel = p0.customMaterialLevel;
    }
    if (p0.userCallsign !== undefined) {
      this.userCallsign = p0.userCallsign;
    }
    if (p0.windowId !== undefined) {
      this.windowId = p0.windowId;
    }
    if (p0.pilotActivityCount !== undefined) {
      this.pilotActivityCount = p0.pilotActivityCount;
    }
    if (p0.atcActivityCount !== undefined) {
      this.atcActivityCount = p0.atcActivityCount;
    }
    if (p0.subscriptionItems !== undefined) {
      this.subscriptionItems = p0.subscriptionItems;
    }
    if (p0.subscriptionLoading !== undefined) {
      this.subscriptionLoading = p0.subscriptionLoading;
    }
    if (p0.homeMapWebMode !== undefined) {
      this.homeMapWebMode = p0.homeMapWebMode;
    }
    if (p0.scrollerForScroll !== undefined) {
      this.scrollerForScroll = p0.scrollerForScroll;
    }
    if (p0.dlpAntiPeepCallback !== undefined) {
      this.dlpAntiPeepCallback = p0.dlpAntiPeepCallback;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__userNickname.purgeDependencyOnElmtId(p0);
    this.__userAvatarUrl.purgeDependencyOnElmtId(p0);
    this.__userQQ.purgeDependencyOnElmtId(p0);
    this.__loginTime.purgeDependencyOnElmtId(p0);
    this.__isUserLoggedIn.purgeDependencyOnElmtId(p0);
    this.__userProfileAnimation.purgeDependencyOnElmtId(p0);
    this.__backgroundUri.purgeDependencyOnElmtId(p0);
    this.__userFlightTime.purgeDependencyOnElmtId(p0);
    this.__userAtcTime.purgeDependencyOnElmtId(p0);
    this.__userPermissions.purgeDependencyOnElmtId(p0);
    this.__activityHistory.purgeDependencyOnElmtId(p0);
    this.__isLoadingHistory.purgeDependencyOnElmtId(p0);
    this.__isPeeping.purgeDependencyOnElmtId(p0);
    this.__showSheet.purgeDependencyOnElmtId(p0);
    this.__currentSheetType.purgeDependencyOnElmtId(p0);
    this.__scanLoginUser.purgeDependencyOnElmtId(p0);
    this.__scanLoginToken.purgeDependencyOnElmtId(p0);
    this.__sheetHeight.purgeDependencyOnElmtId(p0);
    this.__isHuaweiLoggedIn.purgeDependencyOnElmtId(p0);
    this.__huaweiAvatar.purgeDependencyOnElmtId(p0);
    this.__customMaterialLevel.purgeDependencyOnElmtId(p0);
    this.__pilotActivityCount.purgeDependencyOnElmtId(p0);
    this.__atcActivityCount.purgeDependencyOnElmtId(p0);
    this.__subscriptionItems.purgeDependencyOnElmtId(p0);
    this.__subscriptionLoading.purgeDependencyOnElmtId(p0);
    this.__homeMapWebMode.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__userNickname.aboutToBeDeleted();
    this.__userAvatarUrl.aboutToBeDeleted();
    this.__userQQ.aboutToBeDeleted();
    this.__loginTime.aboutToBeDeleted();
    this.__isUserLoggedIn.aboutToBeDeleted();
    this.__userProfileAnimation.aboutToBeDeleted();
    this.__backgroundUri.aboutToBeDeleted();
    this.__userFlightTime.aboutToBeDeleted();
    this.__userAtcTime.aboutToBeDeleted();
    this.__userPermissions.aboutToBeDeleted();
    this.__activityHistory.aboutToBeDeleted();
    this.__isLoadingHistory.aboutToBeDeleted();
    this.__isPeeping.aboutToBeDeleted();
    this.__showSheet.aboutToBeDeleted();
    this.__currentSheetType.aboutToBeDeleted();
    this.__scanLoginUser.aboutToBeDeleted();
    this.__scanLoginToken.aboutToBeDeleted();
    this.__sheetHeight.aboutToBeDeleted();
    this.__isHuaweiLoggedIn.aboutToBeDeleted();
    this.__huaweiAvatar.aboutToBeDeleted();
    this.__customMaterialLevel.aboutToBeDeleted();
    this.__pilotActivityCount.aboutToBeDeleted();
    this.__atcActivityCount.aboutToBeDeleted();
    this.__subscriptionItems.aboutToBeDeleted();
    this.__subscriptionLoading.aboutToBeDeleted();
    this.__homeMapWebMode.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get userNickname() {
    return this.__userNickname.get();
  }
  set userNickname(p0) {
    this.__userNickname.set(p0);
  }
  get userAvatarUrl() {
    return this.__userAvatarUrl.get();
  }
  set userAvatarUrl(p0) {
    this.__userAvatarUrl.set(p0);
  }
  get userQQ() {
    return this.__userQQ.get();
  }
  set userQQ(p0) {
    this.__userQQ.set(p0);
  }
  get loginTime() {
    return this.__loginTime.get();
  }
  set loginTime(p0) {
    this.__loginTime.set(p0);
  }
  get isUserLoggedIn() {
    return this.__isUserLoggedIn.get();
  }
  set isUserLoggedIn(p0) {
    this.__isUserLoggedIn.set(p0);
  }
  get userProfileAnimation() {
    return this.__userProfileAnimation.get();
  }
  set userProfileAnimation(p0) {
    this.__userProfileAnimation.set(p0);
  }
  get backgroundUri() {
    return this.__backgroundUri.get();
  }
  set backgroundUri(p0) {
    this.__backgroundUri.set(p0);
  }
  get userFlightTime() {
    return this.__userFlightTime.get();
  }
  set userFlightTime(p0) {
    this.__userFlightTime.set(p0);
  }
  get userAtcTime() {
    return this.__userAtcTime.get();
  }
  set userAtcTime(p0) {
    this.__userAtcTime.set(p0);
  }
  get userPermissions() {
    return this.__userPermissions.get();
  }
  set userPermissions(p0) {
    this.__userPermissions.set(p0);
  }
  get activityHistory() {
    return this.__activityHistory.get();
  }
  set activityHistory(p0) {
    this.__activityHistory.set(p0);
  }
  get isLoadingHistory() {
    return this.__isLoadingHistory.get();
  }
  set isLoadingHistory(p0) {
    this.__isLoadingHistory.set(p0);
  }
  get isPeeping() {
    return this.__isPeeping.get();
  }
  set isPeeping(p0) {
    this.__isPeeping.set(p0);
  }
  get showSheet() {
    return this.__showSheet.get();
  }
  set showSheet(p0) {
    this.__showSheet.set(p0);
  }
  get currentSheetType() {
    return this.__currentSheetType.get();
  }
  set currentSheetType(p0) {
    this.__currentSheetType.set(p0);
  }
  get scanLoginUser() {
    return this.__scanLoginUser.get();
  }
  set scanLoginUser(p0) {
    this.__scanLoginUser.set(p0);
  }
  get scanLoginToken() {
    return this.__scanLoginToken.get();
  }
  set scanLoginToken(p0) {
    this.__scanLoginToken.set(p0);
  }
  get sheetHeight() {
    return this.__sheetHeight.get();
  }
  set sheetHeight(p0) {
    this.__sheetHeight.set(p0);
  }
  get isHuaweiLoggedIn() {
    return this.__isHuaweiLoggedIn.get();
  }
  set isHuaweiLoggedIn(p0) {
    this.__isHuaweiLoggedIn.set(p0);
  }
  get huaweiAvatar() {
    return this.__huaweiAvatar.get();
  }
  set huaweiAvatar(p0) {
    this.__huaweiAvatar.set(p0);
  }
  get customMaterialLevel() {
    return this.__customMaterialLevel.get();
  }
  set customMaterialLevel(p0) {
    this.__customMaterialLevel.set(p0);
  }
  get pilotActivityCount() {
    return this.__pilotActivityCount.get();
  }
  set pilotActivityCount(p0) {
    this.__pilotActivityCount.set(p0);
  }
  get atcActivityCount() {
    return this.__atcActivityCount.get();
  }
  set atcActivityCount(p0) {
    this.__atcActivityCount.set(p0);
  }
  get subscriptionItems() {
    return this.__subscriptionItems.get();
  }
  set subscriptionItems(p0) {
    this.__subscriptionItems.set(p0);
  }
  get subscriptionLoading() {
    return this.__subscriptionLoading.get();
  }
  set subscriptionLoading(p0) {
    this.__subscriptionLoading.set(p0);
  }
  get homeMapWebMode() {
    return this.__homeMapWebMode.get();
  }
  set homeMapWebMode(p0) {
    this.__homeMapWebMode.set(p0);
  }
  static getEntryName() {
    return "UserProfilePage";
  }
  aboutToAppear() {
    let local_1_0 = this;
    local_1_0.loadUserInfo();
    local_1_0.loadHomeMapMode();
    setTimeout(function () {
      local_1_0.userProfileAnimation = true;
    }, 100);
    local_1_0.initAntiPeepProtection();
  }
  aboutToDisappear() {
    try {
      dlpAntiPeep.off("dlpAntiPeep", this.dlpAntiPeepCallback);
    } catch (catchAcc) {
      console.error("Failed to unregister dlp anti-peep listener:", catchAcc);
    }
  }
  async loadHomeMapMode() {
    try {
      this.homeMapWebMode = await (await preferences.getPreferences(getContext(this), "AppPreferences")).get("homeMapWebMode", false);
    } catch (catchAcc) {
      console.error("Load homeMapWebMode failed:", catchAcc);
    }
    return undefined;
  }
  async saveHomeMapMode(p0) {
    let v0;
    try {
      AppStorage.setOrCreate("homeMapWebMode", p0);
      v0 = await preferences.getPreferences(getContext(this), "AppPreferences");
      await v0.put("homeMapWebMode", p0);
      await v0.flush();
    } catch (catchAcc) {
      console.error("Save homeMapWebMode failed:", catchAcc);
    }
    return undefined;
  }
  async initAntiPeepProtection() {
    try {
      if (await dlpAntiPeep.isDlpAntiPeepSwitchOn()) {
        console.info("Dlp anti-peep switch is ON");
        dlpAntiPeep.on("dlpAntiPeep", this.dlpAntiPeepCallback);
        this.windowId = (await window.getLastWindow(getContext(this))).getWindowProperties().id;
        if (dlpAntiPeep.getDlpAntiPeepInfo() === dlpAntiPeep.DlpAntiPeepStatus.HIDE) {
          console.info("Current dlp anti-peep status is HIDE, setting mask layer");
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
  async loadUserInfo() {
    let v0, v6, v7 /*preferences*/;
    try {
      v6 = await preferences.getPreferences(getContext(this), "AppPreferences");
      v7 = await v6.get("userLoggedIn", false);
      v0 = await v6.get("huaweiLoggedIn", false);
      if (v7 || v0) {
        this.isUserLoggedIn = true;
        this.isHuaweiLoggedIn = v0;
        if (v0) {
          this.userNickname = await v6.get("huaweiNickname", "华为用户");
          this.huaweiAvatar = await v6.get("huaweiAvatar", "");
          this.userQQ = "";
          this.loginTime = "";
          this.userFlightTime = 0;
          this.userAtcTime = 0;
          this.userPermissions = [];
          if (this.huaweiAvatar && this.huaweiAvatar.length > 0) {
            this.userAvatarUrl = this.huaweiAvatar;
          } else {
            this.userAvatarUrl = "";
          }
        } else {
          this.userNickname = await v6.get("userNickname", "用户");
          this.userQQ = await v6.get("userQQ", "");
          this.loginTime = await v6.get("loginTime", "");
          this.userFlightTime = await v6.get("userFlightTime", 0);
          this.userAtcTime = await v6.get("userAtcTime", 0);
          v0 = await v6.get("userPermissions", "[]");
          try {
            this.userPermissions = JSON.parse(v0);
          } catch (catchAcc) {
            this.userPermissions = [];
          }
          if (this.userQQ) {
            this.userAvatarUrl = "https://q1.qlogo.cn/g?b=qq&nk=" + this.userQQ + "&s=640";
          }
        }
        this.userCallsign = this.userNickname;
        this.backgroundUri = await v6.get("backgroundUri", "");
        this.loadSubscriptionStatus();
      } else {
        this.isUserLoggedIn = false;
        this.isHuaweiLoggedIn = false;
        this.userAvatarUrl = "";
      }
    } catch (catchAcc) {
      console.error("加载用户信息失败:", catchAcc);
    }
    return undefined;
  }
  async loadActivityHistory() {
    let v0, v6 /*promptAction*/, v8, acc;
    if (!this.isUserLoggedIn || !this.userCallsign || this.isHuaweiLoggedIn) {
      return undefined;
    }
    this.isLoadingHistory = true;
    try {
      v6 = http.createHttp();
      console.log("Sending GET request with callsign:", this.userCallsign);
      v0 = await v6.request("https://system.ldpfly.cn/hmos/get_activity_history.php?callsign=" + encodeURIComponent(this.userCallsign) + "", {
        "method": http.RequestMethod.GET,
        "header": {
          "Content-Type": "application/json"
        },
        "connectTimeout": 60000,
        "readTimeout": 60000
      });
      console.log("Response headers:", v0.header);
      console.log("Response code:", v0.responseCode);
      if (v0.responseCode === 200) {
        console.log("API Response:", v0.result);
        try {
          v8 = JSON.parse(v0.result);
          if (v8.error) {
            console.error("获取活动历史记录失败:", v8.error);
            promptAction.showToast({
              "message": "获取活动历史记录失败: " + v8.error
            });
          } else if (v8.data && v8.data.length > 0) {
            this.activityHistory = v8.data;
            this.calculateActivityCounts(v8.data);
          } else {
            console.log("No activity history data found");
            this.activityHistory = [];
            this.pilotActivityCount = 0;
            this.atcActivityCount = 0;
          }
        } catch (catchAcc) {
          console.error("Failed to parse response data:", catchAcc);
          try {
            acc = JSON.parse(v0.result);
            this.activityHistory = acc;
            this.calculateActivityCounts(acc);
          } catch (catchAcc) {
            console.error("Failed to parse response as direct array:", catchAcc);
            promptAction.showToast({
              "message": "数据解析失败"
            });
          }
        }
      } else {
        console.error("HTTP请求失败，状态码:", v0.responseCode);
        promptAction.showToast({
          "message": "网络请求失败，状态码:" + v0.responseCode
        });
      }
    } catch (catchAcc) {
      console.error("加载活动历史记录出错:", catchAcc);
      promptAction.showToast({
        "message": "加载活动历史记录出错: " + catchAcc.message
      });
    } finally {
      this.isLoadingHistory = false;
    }
  }
  calculateActivityCounts(p0) {
    this.pilotActivityCount = p0.filter(function (p0) {
      return p0.role.toLowerCase().includes("pilot")
        || p0.role.toLowerCase().includes("飞")
        || p0.role.toLowerCase().includes("飞行员");
    }).length;
    this.atcActivityCount = p0.filter(function (p0) {
      return p0.role.toLowerCase().includes("atc")
        || p0.role.toLowerCase().includes("control")
        || p0.role.toLowerCase().includes("管制");
    }).length;
  }
  async loadSubscriptionStatus() {
    let v0, v6 /*http*/, v7;
    if (!this.userCallsign) {
      return undefined;
    }
    this.subscriptionLoading = true;
    try {
      v6 = http.createHttp();
      v0 = await v6.request("https://system.ldpfly.cn/hmos/subscription_status.php?callsign=" + encodeURIComponent(this.userCallsign) + "", {
        "method": http.RequestMethod.GET,
        "header": {
          "Content-Type": "application/json"
        }
      });
      if (v0.responseCode === 200 && (v7 = JSON.parse(v0.result), v7.code === 200) && v7.data) {
        this.subscriptionItems = v7.data;
      }
      v6.destroy();
    } catch (catchAcc) {
      console.error("加载订阅状态失败:", catchAcc);
    } finally {
      this.subscriptionLoading = false;
    }
  }
  async toggleSubscription(p0) {
    let local_1_2 = this;
    let local_1_0 = p0;
    let local_1_1 = local_1_0.subscribed ? 0 : 1;
    if (local_1_1 === 1) {
      AlertDialog.show({
        "title": "开启订阅推送",
        "message": "开启后将收到「" + local_1_0.name + "」的推送通知，是否允许？",
        "autoCancel": true,
        "alignment": DialogAlignment.Center,
        "buttons": [{
          "value": "取消",
          "action": function () {}
        }, {
          "value": "允许",
          "action": function () {
            return local_1_2.doSubscriptionToggle(local_1_0.type, local_1_1);
          }
        }]
      });
    } else {
      local_1_2.doSubscriptionToggle(local_1_0.type, local_1_1);
    }
    return undefined;
  }
  async doSubscriptionToggle(p0, p1) {
    let v0, v4 /*http*/, v5, v7;
    try {
      v4 = http.createHttp();
      v7 = {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json"
        },
        "extraData": JSON.stringify({
          "callsign": this.userCallsign,
          "type": p0,
          "subscribed": p1
        })
      };
      v0 = await v4.request("https://system.ldpfly.cn/hmos/subscription_toggle.php", v7);
      if (v0.responseCode === 200 && (v5 = JSON.parse(v0.result), v5.code === 200)) {
        promptAction.showToast({
          "message": v5.message
        });
        this.loadSubscriptionStatus();
      }
      v4.destroy();
    } catch (catchAcc) {
      console.error("切换订阅失败:", catchAcc);
      promptAction.showToast({
        "message": "网络错误，请稍后重试"
      });
    }
    return undefined;
  }
  async unsubscribePush() {
    let v4 /*http*/, v5 /*promptAction*/;
    let v3 /*promptAction*/ = AppStorage.get("push_token") || "";
    if (!v3) {
      promptAction.showToast({
        "message": "未找到推送令牌"
      });
      return undefined;
    }
    try {
      v4 = http.createHttp();
      v3 = JSON.parse((await v4.request("https://system.ldpfly.cn/hmos/pushtoken.php", {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json",
          "Device-ID": deviceInfo.productModel || "unknown"
        },
        "extraData": JSON.stringify({
          "token": v3,
          "action": "unbind"
        })
      })).result.toString());
      v5 = v3.code || 0;
      v3 = v3.message || "未知错误";
      if (v5 === 200) {
        promptAction.showToast({
          "message": "已取消推送订阅"
        });
      } else {
        promptAction.showToast({
          "message": "取消失败: " + v3
        });
      }
      v4.destroy();
    } catch (catchAcc) {
      console.error("取消推送订阅失败:");
      promptAction.showToast({
        "message": "网络错误，请稍后重试"
      });
    }
    return undefined;
  }
  async selectBackground() {
    let v0, v5 /*photoAccessHelper*/;
    try {
      v5 = new photoAccessHelper.PhotoSelectOptions();
      v5.MIMEType = photoAccessHelper.PhotoViewMIMETypes.IMAGE_TYPE;
      v5.maxSelectNumber = 1;
      v0 = await new photoAccessHelper.PhotoViewPicker().select(v5);
      v5 = v0;
      if (v0.photoUris.length > 0) {
        this.backgroundUri = v0.photoUris[0];
        v0 = await preferences.getPreferences(getContext(this), "AppPreferences");
        await v0.put("backgroundUri", this.backgroundUri);
        await v0.flush();
      }
      v5 = "PhotoViewPicker.select successfully, PhotoSelectResult uri: " + v5.photoUris[0] + "";
      console.info(v5);
    } catch (catchAcc) {
      console.error("PhotoViewPicker failed with err: " + catchAcc.code + ", " + catchAcc.message + "");
      promptAction.showToast({
        "message": "选择背景图片失败",
        "duration": 2000
      });
    }
    return undefined;
  }
  async resetBackground() {
    let v0;
    try {
      this.backgroundUri = "";
      v0 = await preferences.getPreferences(getContext(this), "AppPreferences");
      await v0.delete("backgroundUri");
      await v0.flush();
      promptAction.showToast({
        "message": "背景已重置",
        "duration": 2000
      });
    } catch (catchAcc) {
      console.error("重置背景失败:", catchAcc);
      promptAction.showToast({
        "message": "重置背景失败",
        "duration": 2000
      });
    }
    return undefined;
  }
  async startScanService() {
    let v0, v4 /*hilog*/;
    try {
      v0 = await scanBarcode.startScanForResult(getContext(this), {
        "scanTypes": [scanCore.ScanType.ALL],
        "enableMultiMode": true,
        "enableAlbum": true
      });
      hilog.info(1, "[Scan CPSample]", "Succeeded in getting ScanResult, result is " + JSON.stringify(v0) + "");
      if (v0.originalValue && v0.originalValue.includes("system.ldpfly.cn/hmos/login") && v0.originalValue.includes("token=")) {
        v4 = this.extractTokenFromUrl(v0.originalValue);
        if (v4) {
          await this.fetchScanLoginUserInfo(v4);
        } else {
          promptAction.showToast({
            "message": "二维码格式不正确",
            "duration": 2000
          });
        }
      } else {
        promptAction.showToast({
          "message": "扫描结果: " + v0.originalValue + "",
          "duration": 3000
        });
      }
    } catch (catchAcc) {
      hilog.error(1, "[Scan CPSample]", "Failed to get ScanResult. Code:" + catchAcc.code + ", message: " + catchAcc.message + "");
      promptAction.showToast({
        "message": "扫描失败，请重试",
        "duration": 2000
      });
    }
    return undefined;
  }
  extractTokenFromUrl(p0) {
    let v2, v4, v5;
    try {
      v2 = p0.split("?");
      if (v2.length > 1) {
        v2 = v2[1].split("&");
        for (v4 = 0; v4 < v2.length; v4 += 1) {
          v5 = v2[v4].split("=");
          if (v5[0] === "token" && v5.length > 1) {
            return v5[1];
          }
        }
      }
      return "";
    } catch (catchAcc) {
      console.error("解析URL失败:", catchAcc);
      return "";
    }
  }
  async fetchScanLoginUserInfo(p0) {
    let v0, v5 /*promptAction*/, v7, v10;
    try {
      v5 = http.createHttp();
      v7 = {
        "token": p0,
        "callsign": this.userNickname
      };
      console.log("Sending scan login request to: https://system.ldpfly.cn/hmos/mobile_login.php");
      console.log("Request data:", JSON.stringify(v7));
      v10 = {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json"
        },
        "extraData": JSON.stringify(v7),
        "connectTimeout": 60000,
        "readTimeout": 60000
      };
      v0 = await v5.request("https://system.ldpfly.cn/hmos/mobile_login.php", v10);
      console.log("Response code:", v0.responseCode);
      console.log("Response result:", v0.result);
      if (v0.responseCode === 200) {
        v5 = JSON.parse(v0.result);
        if (v5.success && v5.status === "waiting_confirmation") {
          if (v5.userDetails) {
            this.scanLoginUser = {
              "callsign": v5.userDetails.callsign,
              "avatarUrl": v5.userDetails.avatar || {
                "id": 16777351,
                "type": 20000,
                "params": [],
                "bundleName": "com.example.ldpflyefb",
                "moduleName": "entry"
              }
            };
          } else {
            this.scanLoginUser = {
              "callsign": this.userNickname,
              "avatarUrl": this.userAvatarUrl || {
                "id": 16777351,
                "type": 20000,
                "params": [],
                "bundleName": "com.example.ldpflyefb",
                "moduleName": "entry"
              }
            };
          }
          this.scanLoginToken = p0;
          this.currentSheetType = local_0_0.SCAN_LOGIN;
          this.showSheet = true;
          promptAction.showToast({
            "message": "扫码成功，请在手机端确认登录",
            "duration": 3000
          });
          this.startPollingForLogin(p0);
        } else if (v5.success && v5.status === "logged_in") {
          await this.updateLoginStatusOnly(v5.callsign);
          this.showSheet = false;
          promptAction.showToast({
            "message": "登录成功",
            "duration": 2000
          });
          await this.loadUserInfo();
        } else if (!v5.success && v5.message) {
          promptAction.showToast({
            "message": v5.message,
            "duration": 3000
          });
        } else {
          promptAction.showToast({
            "message": "扫码失败",
            "duration": 2000
          });
        }
      } else if (v0.responseCode === 400) {
        promptAction.showToast({
          "message": "二维码已过期或无效，请重新扫码",
          "duration": 3000
        });
      } else {
        promptAction.showToast({
          "message": "网络请求失败，状态码: " + v0.responseCode,
          "duration": 2000
        });
      }
    } catch (catchAcc) {
      console.error("获取扫码登录用户信息失败:", catchAcc);
      promptAction.showToast({
        "message": "获取用户信息失败: " + catchAcc.message,
        "duration": 2000
      });
    }
    return undefined;
  }
  async startPollingForLogin(p0) {
    let local_1_1;
    let local_1_2 = this;
    let local_1_0 = p0;
    local_1_1 = setInterval(async function () {
      let v0, v5 /*pollingInterval*/, v7;
      try {
        v0 = await http.createHttp().request("https://system.ldpfly.cn/check_login.php?token=" + local_1_0 + "", {
          "method": http.RequestMethod.GET,
          "header": {
            "Content-Type": "application/json"
          },
          "connectTimeout": 60000,
          "readTimeout": 60000
        });
        if (v0.responseCode === 200) {
          v5 = JSON.parse(v0.result);
          switch (v5.status) {
            case "success":
              clearInterval(local_1_1);
              local_1_2.showSheet = false;
              promptAction.showToast({
                "message": "登录成功",
                "duration": 2000
              });
              await local_1_2.loadUserInfo();
              break;
            case "expired":
              clearInterval(local_1_1);
              local_1_2.showSheet = false;
              v7 = {
                "message": null,
                "duration": 3000
              };
              v7.message = v5.message || "登录超时，请重新扫码";
              promptAction.showToast(v7);
              break;
            case "pending_with_user":
              console.log("等待用户在网页端确认登录...");
              break;
          }
        } else if (v0.responseCode === 400) {
          clearInterval(local_1_1);
          local_1_2.showSheet = false;
          promptAction.showToast({
            "message": "二维码已过期，请重新扫码",
            "duration": 3000
          });
        }
      } catch (catchAcc) {
        console.error("轮询检查登录状态失败:", catchAcc);
      }
      return undefined;
    }, 2000);
    return undefined;
  }
  async performScanLogin() {
    let v0, v5 /*http*/, v7, v10;
    try {
      v5 = http.createHttp();
      v7 = {
        "token": this.scanLoginToken,
        "callsign": this.userNickname
      };
      console.log("Sending confirm login request to: https://system.ldpfly.cn/hmos/mobile_login.php");
      console.log("Request data:", JSON.stringify(v7));
      v10 = {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json"
        },
        "extraData": JSON.stringify(v7),
        "connectTimeout": 60000,
        "readTimeout": 60000
      };
      v0 = await v5.request("https://system.ldpfly.cn/hmos/mobile_login.php", v10);
      console.log("Confirm login response code:", v0.responseCode);
      console.log("Confirm login response result:", v0.result);
      if (v0.responseCode === 200) {
        v5 = JSON.parse(v0.result);
        if (v5.success && v5.status === "logged_in") {
          await this.updateLoginStatusOnly(v5.callsign);
          this.showSheet = false;
          promptAction.showToast({
            "message": "登录成功",
            "duration": 2000
          });
          await this.loadUserInfo();
          if (v5.redirect) {
            console.log("Login successful, redirect instruction received");
          }
        } else if (v5.success && v5.status === "waiting_confirmation") {
          v7 = {
            "message": v5.message || "请在手机上确认登录",
            "duration": 2000
          };
          promptAction.showToast(v7);
        } else if (!v5.success && v5.message) {
          this.showSheet = false;
          promptAction.showToast({
            "message": v5.message,
            "duration": 3000
          });
        } else {
          this.showSheet = false;
          promptAction.showToast({
            "message": v5.message || "登录失败",
            "duration": 2000
          });
        }
      } else if (v0.responseCode === 400) {
        this.showSheet = false;
        promptAction.showToast({
          "message": "二维码已过期或无效，请重新扫码",
          "duration": 3000
        });
      } else {
        this.showSheet = false;
        promptAction.showToast({
          "message": "网络请求失败，状态码: " + v0.responseCode,
          "duration": 2000
        });
      }
    } catch (catchAcc) {
      this.showSheet = false;
      console.error("扫码登录失败:", catchAcc);
      promptAction.showToast({
        "message": "登录失败，请重试: " + catchAcc.message,
        "duration": 2000
      });
    }
    return undefined;
  }
  async updateLoginStatusOnly(p0) {
    let v0;
    try {
      v0 = await preferences.getPreferences(getContext(this), "AppPreferences");
      await v0.put("userLoggedIn", true);
      await v0.put("userNickname", p0);
      await v0.flush();
    } catch (catchAcc) {
      console.error("更新登录状态失败:", catchAcc);
    }
    return undefined;
  }
  confirmLogout() {
    let local_1_0 = this;
    AlertDialog.show({
      "title": "确认退出",
      "message": "确定要退出登录吗？退出后将重新加载应用。",
      "autoCancel": true,
      "alignment": DialogAlignment.Center,
      "offset": {
        "dx": 0,
        "dy": -20
      },
      "buttonDirection": DialogButtonDirection.HORIZONTAL,
      "buttons": [{
        "value": "取消",
        "action": function () {
          console.log("取消退出登录");
        }
      }, {
        "value": "确定",
        "action": function () {
          local_1_0.logout();
        }
      }],
      "cancel": function () {
        console.log("关闭退出确认弹窗");
      }
    });
  }
  async logout() {
    let v0;
    let local_1_0 = this;
    try {
      v0 = await preferences.getPreferences(getContext(local_1_0), "AppPreferences");
      await v0.put("userLoggedIn", false);
      await v0.put("huaweiLoggedIn", false);
      await v0.delete("userNickname");
      await v0.delete("huaweiNickname");
      await v0.delete("huaweiAvatar");
      await v0.delete("userQQ");
      await v0.delete("loginTime");
      await v0.delete("backgroundUri");
      await v0.delete("userFlightTime");
      await v0.delete("userAtcTime");
      await v0.delete("userPermissions");
      await v0.flush();
      local_1_0.isUserLoggedIn = false;
      local_1_0.isHuaweiLoggedIn = false;
      local_1_0.userNickname = "未登录";
      local_1_0.userAvatarUrl = "";
      local_1_0.userQQ = "";
      local_1_0.loginTime = "";
      local_1_0.userFlightTime = 0;
      local_1_0.userAtcTime = 0;
      local_1_0.userPermissions = [];
      local_1_0.huaweiAvatar = "";
      promptAction.showToast({
        "message": "退出登录成功，正在重新加载应用...",
        "duration": 2000
      });
      setTimeout(function () {
        local_1_0.restartApp();
      }, 2000);
    } catch (catchAcc) {
      console.error("退出登录失败:", catchAcc);
      promptAction.showToast({
        "message": "退出登录失败",
        "duration": 2000
      });
    }
    return undefined;
  }
  restartApp() {
    try {
      router.clear();
      router.replaceUrl({
        "url": "pages/Index"
      });
    } catch (catchAcc) {
      console.error("重启应用失败:", catchAcc);
      promptAction.showToast({
        "message": "重启失败，请手动重启应用",
        "duration": 3000
      });
    }
  }
  navigateToLoginPage() {
    router.replaceUrl({
      "url": "pages/AccountPage"
    });
  }
  sheetBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.currentSheetType === local_0_0.ACTIVITY_HISTORY) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.activityHistorySheet.bind(local_1_0)();
        });
      } else if (local_1_0.currentSheetType === local_0_0.SCAN_LOGIN) {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.scanLoginSheet.bind(local_1_0)();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(2, function () {});
      }
    }, If);
    If.pop();
  }
  activityHistorySheet(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Stack.create();
      Stack.width("100%");
      Stack.alignContent(Alignment.Center);
    }, Stack);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      DataPanel.create({
        "values": [local_1_0.pilotActivityCount, local_1_0.atcActivityCount],
        "max": Math.max(local_1_0.pilotActivityCount + local_1_0.atcActivityCount, 10),
        "type": DataPanelType.Circle
      });
      DataPanel.width(250);
      DataPanel.height(250);
      DataPanel.margin({
        "top": 20,
        "bottom": 20
      });
    }, DataPanel);
    DataPanel.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("" + (local_1_0.pilotActivityCount + local_1_0.atcActivityCount) + "");
      Text.fontSize(40);
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontWeight(FontWeight.Bold);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("活动总数");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125829216,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    Column.pop();
    Stack.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.justifyContent(FlexAlign.Center);
      Row.margin({
        "bottom": 20
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.margin({
        "right": 20
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Circle.create();
      Circle.fill("#F8BA07");
      Circle.width(12);
      Circle.height(12);
      Circle.margin({
        "right": 5
      });
    }, Circle);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("飞行员: " + local_1_0.pilotActivityCount + "");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Circle.create();
      Circle.fill("#FF6B35");
      Circle.width(12);
      Circle.height(12);
      Circle.margin({
        "right": 5
      });
    }, Circle);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("管制员: " + local_1_0.atcActivityCount + "");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    Row.pop();
    Row.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("生成活动报告");
      Button.fontSize(16);
      Button.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.backgroundColor({
        "id": 125829510,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.borderRadius(25);
      Button.width("80%");
      Button.height(45);
      Button.margin({
        "bottom": 20
      });
      Button.onClick(function () {
        promptAction.showToast({
          "message": "活动报告：您共参与" + (local_1_0.pilotActivityCount + local_1_0.atcActivityCount) + "次活动，其中飞行" + local_1_0.pilotActivityCount + "次，管制" + local_1_0.atcActivityCount + "次",
          "duration": 4000
        });
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Scroll.create();
      Scroll.layoutWeight(1);
    }, Scroll);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "left": 20,
        "right": 20,
        "bottom": 20
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isLoadingHistory) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.width("100%");
            Row.justifyContent(FlexAlign.Center);
            Row.padding(20);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("加载中...");
            Text.fontSize(16);
            Text.fontColor({
              "id": 125829216,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          Row.pop();
        });
      } else if (local_1_0.activityHistory.length === 0) {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.width("100%");
            Row.justifyContent(FlexAlign.Center);
            Row.padding(20);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("暂无活动记录");
            Text.fontSize(16);
            Text.fontColor({
              "id": 125829216,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          Row.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(2, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            ForEach.create();
            local_1_0.forEachUpdateFunction(p0, local_1_0.activityHistory, function (p0, p1) {
              let local_2_0 = p0;
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Column.create();
                Column.width("100%");
                Column.backgroundColor({
                  "id": 125829510,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Column.borderRadius(15);
                Column.margin({
                  "bottom": 10
                });
              }, Column);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Row.create();
                Row.width("100%");
                Row.padding({
                  "left": 15,
                  "right": 15,
                  "top": 10
                });
              }, Row);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(local_2_0.title);
                Text.fontSize(16);
                Text.fontColor({
                  "id": 125829210,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Text.fontWeight(FontWeight.Medium);
                Text.layoutWeight(1);
                Text.textAlign(TextAlign.Start);
              }, Text);
              Text.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(local_2_0.time);
                Text.fontSize(14);
                Text.fontColor({
                  "id": 125829216,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
              }, Text);
              Text.pop();
              Row.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Row.create();
                Row.width("100%");
                Row.padding({
                  "left": 15,
                  "right": 15,
                  "bottom": 10
                });
              }, Row);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create("角色: " + local_2_0.role + "");
                Text.fontSize(14);
                Text.fontColor({
                  "id": 125829216,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Text.layoutWeight(1);
                Text.textAlign(TextAlign.Start);
              }, Text);
              Text.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(local_2_0.status);
                Text.fontSize(14);
                Text.fontColor(local_2_0.status === "已完成" ? "#00cc66" : "#ff9900");
              }, Text);
              Text.pop();
              Row.pop();
              Column.pop();
            }, undefined, true, false);
          }, ForEach);
          ForEach.pop();
        });
      }
    }, If);
    If.pop();
    Column.pop();
    Scroll.pop();
    Column.pop();
  }
  scanLoginSheet(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "left": 20,
        "right": 20
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Image.create(local_1_0.scanLoginUser.avatarUrl || {
        "id": 16777351,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Image.width(80);
      Image.height(80);
      Image.borderRadius(40);
      Image.margin({
        "top": 30,
        "bottom": 15
      });
      Image.shadow({
        "radius": 8,
        "color": "#00000033",
        "offsetX": 0,
        "offsetY": 2
      });
    }, Image);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.scanLoginUser.callsign);
      Text.fontSize(18);
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontWeight(FontWeight.Bold);
      Text.margin({
        "bottom": 5
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("扫码成功，请在LDP FLY ADS确认登录");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125829216,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.margin({
        "bottom": 30
      });
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "left": 20,
        "right": 20,
        "top": 15,
        "bottom": 15
      });
      Column.margin({
        "bottom": 30
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.margin({
        "bottom": 10
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Image.create({
        "id": 16777364,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Image.width(20);
      Image.height(20);
      Image.margin({
        "right": 8
      });
    }, Image);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("安全提醒");
      Text.fontSize(16);
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontWeight(FontWeight.Medium);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("请确认是您本人操作，并仔细核对登录信息");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125829216,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.margin({
        "bottom": 5
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("谨防钓鱼网站，确保平台地址正确");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125829216,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("确认");
      Button.fontSize(16);
      Button.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.backgroundColor("#007DFF");
      Button.borderRadius(25);
      Button.width("80%");
      Button.height(45);
      Button.onClick(function () {
        local_1_0.showSheet = false;
      });
      Button.margin({
        "bottom": 20
      });
    }, Button);
    Button.pop();
    Column.pop();
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v4;
      Stack.create();
      Stack.width("100%");
      Stack.height("100%");
      v4 = {
        "height": local_1_0.sheetHeight,
        "dragBar": true,
        "showClose": true,
        "onWillAppear": function () {
          if (local_1_0.currentSheetType === local_0_0.ACTIVITY_HISTORY) {
            local_1_0.sheetHeight = 750;
          } else if (local_1_0.currentSheetType === local_0_0.SCAN_LOGIN) {
            local_1_0.sheetHeight = 500;
          }
        },
        "onWillDismiss": function (p0) {
          if (p0.reason === DismissReason.SLIDE_DOWN) {
            console.info("Pull down dismiss blocked");
          } else {
            p0.dismiss();
          }
        },
        "title": null
      };
      v4.title = {
        "title": local_1_0.currentSheetType === local_0_0.ACTIVITY_HISTORY ? "活动历史记录" : local_1_0.currentSheetType === local_0_0.SCAN_LOGIN ? "扫码登录" : ""
      };
      Stack.bindSheet({
        "value": local_1_0.showSheet,
        "changeEvent": function (p0) {
          local_1_0.showSheet = p0;
        }
      }, {
        "builder": function () {
          local_1_0.sheetBuilder();
        }
      }, v4);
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
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*HdsNavigationTitleMode*/, v3, v4;
      HdsNavigation.create(new NavPathStack(), {
        "moduleName": "entry",
        "pagePath": "entry/src/main/ets/pages/UserProfilePage",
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
          "mainTitle": "用户信息"
        },
        "menu": null
      };
      if (!local_1_0.isHuaweiLoggedIn && local_1_0.isUserLoggedIn) {
        v4 = {
          "value": [{
            "content": {
              "label": "扫一扫",
              "icon": {
                "id": 125831597,
                "type": 40000,
                "params": [],
                "bundleName": "com.example.ldpflyefb",
                "moduleName": "entry"
              },
              "action": function () {
                local_1_0.startScanService();
              }
            }
          }]
        };
      } else {
        v4 = undefined;
      }
      v3.menu = v4;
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
      Scroll.width("100%");
      Scroll.layoutWeight(1);
      Scroll.scrollBar(BarState.Off);
    }, Scroll);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "left": 20,
        "right": 20
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isUserLoggedIn) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.padding({
              "bottom": 20
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Blank.create();
            Blank.height(120);
          }, Blank);
          Blank.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.backgroundColor({
              "id": 125829510,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Column.borderRadius(20);
            Column.padding({
              "bottom": 20
            });
            Column.margin({
              "bottom": 20
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v0;
            If.create();
            if (local_1_0.userAvatarUrl && (v0 = 0, local_1_0.userAvatarUrl.length > 0)) {
              local_1_0.ifElseBranchUpdateFunction(v0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Image.create(local_1_0.userAvatarUrl);
                  globalThis.Context.animation({
                    "duration": 500,
                    "curve": Curve.EaseInOut
                  });
                  Image.width(100);
                  Image.height(100);
                  Image.borderRadius(50);
                  Image.margin({
                    "top": 30,
                    "bottom": 20
                  });
                  Image.scale({
                    "x": local_1_0.userProfileAnimation ? 1 : 0.5,
                    "y": local_1_0.userProfileAnimation ? 1 : 0.5
                  });
                  Image.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                  globalThis.Context.animation(null);
                  Image.shadow({
                    "radius": 10,
                    "color": "#00000033",
                    "offsetX": 0,
                    "offsetY": 4
                  });
                }, Image);
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Image.create({
                    "id": 16777351,
                    "type": 20000,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  globalThis.Context.animation({
                    "duration": 500,
                    "curve": Curve.EaseInOut
                  });
                  Image.width(100);
                  Image.height(100);
                  Image.borderRadius(50);
                  Image.margin({
                    "top": 30,
                    "bottom": 20
                  });
                  Image.scale({
                    "x": local_1_0.userProfileAnimation ? 1 : 0.5,
                    "y": local_1_0.userProfileAnimation ? 1 : 0.5
                  });
                  Image.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                  globalThis.Context.animation(null);
                  Image.shadow({
                    "radius": 10,
                    "color": "#00000033",
                    "offsetX": 0,
                    "offsetY": 4
                  });
                }, Image);
              });
            }
          }, If);
          If.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.userNickname);
            globalThis.Context.animation({
              "duration": 500,
              "curve": Curve.EaseInOut,
              "delay": 100
            });
            Text.fontSize(22);
            Text.fontColor({
              "id": 125829210,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.fontWeight(FontWeight.Bold);
            Text.margin({
              "bottom": 5
            });
            Text.scale({
              "x": local_1_0.userProfileAnimation ? 1 : 0.8,
              "y": local_1_0.userProfileAnimation ? 1 : 0.8
            });
            Text.opacity(local_1_0.userProfileAnimation ? 1 : 0);
            globalThis.Context.animation(null);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("已登录");
            globalThis.Context.animation({
              "duration": 500,
              "curve": Curve.EaseInOut,
              "delay": 200
            });
            Text.fontSize(14);
            Text.fontColor("#00ff99");
            Text.margin({
              "bottom": 30
            });
            Text.scale({
              "x": local_1_0.userProfileAnimation ? 1 : 0.8,
              "y": local_1_0.userProfileAnimation ? 1 : 0.8
            });
            Text.opacity(local_1_0.userProfileAnimation ? 1 : 0);
            globalThis.Context.animation(null);
          }, Text);
          Text.pop();
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (!local_1_0.isHuaweiLoggedIn) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  Column.width("90%");
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  globalThis.Context.animation({
                    "duration": 500,
                    "curve": Curve.EaseInOut,
                    "delay": 300
                  });
                  Row.width("100%");
                  Row.padding({
                    "left": 20,
                    "right": 20,
                    "top": 15,
                    "bottom": 15
                  });
                  Row.backgroundColor({
                    "id": 125829510,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Row.borderRadius(15);
                  Row.margin({
                    "bottom": 10
                  });
                  Row.scale({
                    "x": local_1_0.userProfileAnimation ? 1 : 0.9,
                    "y": local_1_0.userProfileAnimation ? 1 : 0.9
                  });
                  Row.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                  globalThis.Context.animation(null);
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("登录时间");
                  Text.fontSize(16);
                  Text.fontColor({
                    "id": 125829216,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.width("30%");
                  Text.textAlign(TextAlign.Start);
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create(local_1_0.loginTime || "未知");
                  Text.fontSize(16);
                  Text.fontColor({
                    "id": 125829210,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.layoutWeight(1);
                  Text.textAlign(TextAlign.End);
                }, Text);
                Text.pop();
                Row.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  globalThis.Context.animation({
                    "duration": 500,
                    "curve": Curve.EaseInOut,
                    "delay": 350
                  });
                  Row.width("100%");
                  Row.padding({
                    "left": 20,
                    "right": 20,
                    "top": 15,
                    "bottom": 15
                  });
                  Row.backgroundColor({
                    "id": 125829510,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Row.borderRadius(15);
                  Row.margin({
                    "bottom": 10
                  });
                  Row.scale({
                    "x": local_1_0.userProfileAnimation ? 1 : 0.9,
                    "y": local_1_0.userProfileAnimation ? 1 : 0.9
                  });
                  Row.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                  globalThis.Context.animation(null);
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("QQ 号码");
                  Text.fontSize(16);
                  Text.fontColor({
                    "id": 125829216,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.width("30%");
                  Text.textAlign(TextAlign.Start);
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create(local_1_0.isPeeping ? "****" : local_1_0.userQQ || "未设置");
                  Text.fontSize(16);
                  Text.fontColor({
                    "id": 125829210,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.layoutWeight(1);
                  Text.textAlign(TextAlign.End);
                }, Text);
                Text.pop();
                Row.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  globalThis.Context.animation({
                    "duration": 500,
                    "curve": Curve.EaseInOut,
                    "delay": 400
                  });
                  Row.width("100%");
                  Row.padding({
                    "left": 20,
                    "right": 20,
                    "top": 15,
                    "bottom": 15
                  });
                  Row.backgroundColor({
                    "id": 125829510,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Row.borderRadius(15);
                  Row.margin({
                    "bottom": 10
                  });
                  Row.scale({
                    "x": local_1_0.userProfileAnimation ? 1 : 0.9,
                    "y": local_1_0.userProfileAnimation ? 1 : 0.9
                  });
                  Row.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                  globalThis.Context.animation(null);
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("飞行时长");
                  Text.fontSize(16);
                  Text.fontColor({
                    "id": 125829216,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.width("30%");
                  Text.textAlign(TextAlign.Start);
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("" + local_1_0.userFlightTime.toFixed(1) + " 小时");
                  Text.fontSize(16);
                  Text.fontColor({
                    "id": 125829210,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.layoutWeight(1);
                  Text.textAlign(TextAlign.End);
                }, Text);
                Text.pop();
                Row.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  globalThis.Context.animation({
                    "duration": 500,
                    "curve": Curve.EaseInOut,
                    "delay": 450
                  });
                  Row.width("100%");
                  Row.padding({
                    "left": 20,
                    "right": 20,
                    "top": 15,
                    "bottom": 15
                  });
                  Row.backgroundColor({
                    "id": 125829510,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Row.borderRadius(15);
                  Row.margin({
                    "bottom": 10
                  });
                  Row.scale({
                    "x": local_1_0.userProfileAnimation ? 1 : 0.9,
                    "y": local_1_0.userProfileAnimation ? 1 : 0.9
                  });
                  Row.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                  globalThis.Context.animation(null);
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("管制时长");
                  Text.fontSize(16);
                  Text.fontColor({
                    "id": 125829216,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.width("30%");
                  Text.textAlign(TextAlign.Start);
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("" + local_1_0.userAtcTime.toFixed(1) + " 小时");
                  Text.fontSize(16);
                  Text.fontColor({
                    "id": 125829210,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.layoutWeight(1);
                  Text.textAlign(TextAlign.End);
                }, Text);
                Text.pop();
                Row.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  globalThis.Context.animation({
                    "duration": 500,
                    "curve": Curve.EaseInOut,
                    "delay": 500
                  });
                  Row.width("100%");
                  Row.padding({
                    "left": 20,
                    "right": 20,
                    "top": 15,
                    "bottom": 15
                  });
                  Row.backgroundColor({
                    "id": 125829510,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Row.borderRadius(15);
                  Row.margin({
                    "bottom": 30
                  });
                  Row.scale({
                    "x": local_1_0.userProfileAnimation ? 1 : 0.9,
                    "y": local_1_0.userProfileAnimation ? 1 : 0.9
                  });
                  Row.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                  globalThis.Context.animation(null);
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("权限");
                  Text.fontSize(16);
                  Text.fontColor({
                    "id": 125829216,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.width("30%");
                  Text.textAlign(TextAlign.Start);
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v2 = local_1_0.isPeeping ? "****" : local_1_0.userPermissions.length > 0 ? local_1_0.userPermissions.join(", ") : "无权限";
                  Text.create(v2);
                  Text.fontSize(16);
                  Text.fontColor({
                    "id": 125829210,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.layoutWeight(1);
                  Text.textAlign(TextAlign.End);
                }, Text);
                Text.pop();
                Row.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("通知订阅管理");
                  Text.fontSize(16);
                  Text.fontColor({
                    "id": 125829210,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.fontWeight(FontWeight.Bold);
                  Text.width("100%");
                  Text.margin({
                    "top": 10,
                    "bottom": 12
                  });
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  ForEach.create();
                  local_1_0.forEachUpdateFunction(p0, local_1_0.subscriptionItems, function (p0) {
                    let local_2_0 = p0;
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Row.create();
                      Row.width("100%");
                      Row.padding({
                        "left": 16,
                        "right": 16,
                        "top": 12,
                        "bottom": 12
                      });
                      Row.backgroundColor({
                        "id": 125829510,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                      Row.borderRadius(15);
                      Row.margin({
                        "bottom": 8
                      });
                    }, Row);
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Column.create();
                      Column.layoutWeight(1);
                      Column.alignItems(HorizontalAlign.Start);
                    }, Column);
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Text.create(local_2_0.name);
                      Text.fontSize(15);
                      Text.fontColor({
                        "id": 125829210,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                      Text.fontWeight(FontWeight.Medium);
                    }, Text);
                    Text.pop();
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Text.create(local_2_0.description);
                      Text.fontSize(12);
                      Text.fontColor({
                        "id": 125829216,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                      Text.margin({
                        "top": 2
                      });
                    }, Text);
                    Text.pop();
                    Column.pop();
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Toggle.create({
                        "type": ToggleType.Switch,
                        "isOn": local_2_0.subscribed === 1
                      });
                      Toggle.onChange(function () {
                        local_1_0.toggleSubscription(local_2_0);
                      });
                    }, Toggle);
                    Toggle.pop();
                    Row.pop();
                  }, function (p0) {
                    return p0.type;
                  }, false, false);
                }, ForEach);
                ForEach.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  Row.width("100%");
                  Row.padding({
                    "left": 16,
                    "right": 16,
                    "top": 12,
                    "bottom": 12
                  });
                  Row.backgroundColor({
                    "id": 125829510,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Row.borderRadius(15);
                  Row.margin({
                    "bottom": 8
                  });
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  Column.layoutWeight(1);
                  Column.alignItems(HorizontalAlign.Start);
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("首页地图切换为航空地图");
                  Text.fontSize(15);
                  Text.fontColor({
                    "id": 125829210,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.fontWeight(FontWeight.Medium);
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("开启后首页地图显示航空地图");
                  Text.fontSize(12);
                  Text.fontColor({
                    "id": 125829216,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.margin({
                    "top": 2
                  });
                }, Text);
                Text.pop();
                Column.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Toggle.create({
                    "type": ToggleType.Switch,
                    "isOn": local_1_0.homeMapWebMode
                  });
                  Toggle.onChange(function (p0) {
                    local_1_0.homeMapWebMode = p0;
                    local_1_0.saveHomeMapMode(p0);
                  });
                }, Toggle);
                Toggle.pop();
                Row.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Button.createWithLabel("推送通知");
                  Button.fontSize(16);
                  Button.fontColor({
                    "id": 125829210,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Button.backgroundColor({
                    "id": 125829510,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Button.borderRadius(25);
                  Button.width("100%");
                  Button.height(45);
                  Button.margin({
                    "bottom": 15
                  });
                  Button.onClick(function () {
                    let local_2_0;
                    try {
                      local_2_0 = local_1_0.getUIContext().getHostContext();
                      notificationManager.isNotificationEnabled().then(function (p0) {
                        if (!p0) {
                          notificationManager.openNotificationSettingsWithResult(local_2_0).catch(function () {});
                        } else {
                          promptAction.showToast({
                            "message": "通知已开启"
                          });
                        }
                      });
                    } catch (catchAcc) {
                      hilog.error(0, "Profile", "通知失败: " + catchAcc.message + "");
                    }
                  });
                }, Button);
                Button.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Button.createWithLabel("解绑设备呼号");
                  Button.fontSize(16);
                  Button.fontColor("#dc3545");
                  Button.backgroundColor({
                    "id": 125829510,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Button.borderRadius(25);
                  Button.width("100%");
                  Button.height(45);
                  Button.margin({
                    "bottom": 15
                  });
                  Button.onClick(function () {
                    let v0 /*promptAction*/ = promptAction.showDialog({
                      "title": "解绑设备呼号",
                      "message": "解绑后该设备的推送将不再关联您的账号，登录后自动重新绑定",
                      "buttons": [{
                        "text": "保留订阅",
                        "color": "#6C9BCF"
                      }, {
                        "text": "取消订阅",
                        "color": "#dc3545"
                      }]
                    });
                    v0.then(function (p0) {
                      if (p0.index === 1) {
                        local_1_0.unsubscribePush();
                      }
                    });
                  });
                }, Button);
                Button.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  Column.width("100%");
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Button.createWithLabel("查看活动历史记录");
                  globalThis.Context.animation({
                    "duration": 500,
                    "curve": Curve.EaseInOut,
                    "delay": 550
                  });
                  Button.fontSize(16);
                  Button.fontColor({
                    "id": 125829210,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Button.backgroundColor({
                    "id": 125829510,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Button.borderRadius(25);
                  Button.width("100%");
                  Button.height(45);
                  Button.margin({
                    "bottom": 15
                  });
                  Button.onClick(function () {
                    local_1_0.loadActivityHistory();
                    local_1_0.currentSheetType = local_0_0.ACTIVITY_HISTORY;
                    local_1_0.showSheet = true;
                  });
                  Button.scale({
                    "x": local_1_0.userProfileAnimation ? 1 : 0.8,
                    "y": local_1_0.userProfileAnimation ? 1 : 0.8
                  });
                  Button.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                  globalThis.Context.animation(null);
                  Button.shadow({
                    "radius": 5,
                    "color": "#00000033",
                    "offsetX": 0,
                    "offsetY": 2
                  });
                }, Button);
                Button.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  Row.width("100%");
                  Row.margin({
                    "bottom": 30
                  });
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Button.createWithLabel("设置背景");
                  globalThis.Context.animation({
                    "duration": 500,
                    "curve": Curve.EaseInOut,
                    "delay": 600
                  });
                  Button.fontSize(16);
                  Button.fontColor({
                    "id": 125829210,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Button.backgroundColor({
                    "id": 125829510,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Button.borderRadius(25);
                  Button.layoutWeight(1);
                  Button.height(45);
                  Button.margin({
                    "right": 5
                  });
                  Button.onClick(function () {
                    local_1_0.selectBackground();
                  });
                  Button.scale({
                    "x": local_1_0.userProfileAnimation ? 1 : 0.8,
                    "y": local_1_0.userProfileAnimation ? 1 : 0.8
                  });
                  Button.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                  globalThis.Context.animation(null);
                  Button.shadow({
                    "radius": 5,
                    "color": "#00000033",
                    "offsetX": 0,
                    "offsetY": 2
                  });
                }, Button);
                Button.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  If.create();
                  if (local_1_0.backgroundUri) {
                    local_1_0.ifElseBranchUpdateFunction(0, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Button.createWithLabel("重置");
                        globalThis.Context.animation({
                          "duration": 500,
                          "curve": Curve.EaseInOut,
                          "delay": 650
                        });
                        Button.fontSize(16);
                        Button.fontColor({
                          "id": 125829210,
                          "type": 10001,
                          "params": [],
                          "bundleName": "com.example.ldpflyefb",
                          "moduleName": "entry"
                        });
                        Button.backgroundColor({
                          "id": 125829510,
                          "type": 10001,
                          "params": [],
                          "bundleName": "com.example.ldpflyefb",
                          "moduleName": "entry"
                        });
                        Button.borderRadius(25);
                        Button.layoutWeight(1);
                        Button.height(45);
                        Button.margin({
                          "left": 5
                        });
                        Button.onClick(function () {
                          local_1_0.resetBackground();
                        });
                        Button.scale({
                          "x": local_1_0.userProfileAnimation ? 1 : 0.8,
                          "y": local_1_0.userProfileAnimation ? 1 : 0.8
                        });
                        Button.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                        globalThis.Context.animation(null);
                        Button.shadow({
                          "radius": 5,
                          "color": "#00000033",
                          "offsetX": 0,
                          "offsetY": 2
                        });
                        Button.border({
                          "width": 1,
                          "color": {
                            "id": 125829216,
                            "type": 10001,
                            "params": [],
                            "bundleName": "com.example.ldpflyefb",
                            "moduleName": "entry"
                          }
                        });
                      }, Button);
                      Button.pop();
                    });
                  } else {
                    local_1_0.ifElseBranchUpdateFunction(1, function () {});
                  }
                }, If);
                If.pop();
                Row.pop();
                Column.pop();
                Column.pop();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  Column.width("90%");
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  globalThis.Context.animation({
                    "duration": 500,
                    "curve": Curve.EaseInOut,
                    "delay": 350
                  });
                  Column.width("100%");
                  Column.padding({
                    "left": 20,
                    "right": 20,
                    "top": 15,
                    "bottom": 15
                  });
                  Column.backgroundColor({
                    "id": 125829510,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Column.borderRadius(15);
                  Column.margin({
                    "bottom": 20
                  });
                  Column.scale({
                    "x": local_1_0.userProfileAnimation ? 1 : 0.9,
                    "y": local_1_0.userProfileAnimation ? 1 : 0.9
                  });
                  Column.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                  globalThis.Context.animation(null);
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("华为账号登录仅显示昵称和头像");
                  Text.fontSize(14);
                  Text.fontColor({
                    "id": 125829216,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.textAlign(TextAlign.Center);
                  Text.margin({
                    "bottom": 5
                  });
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("部分功能不可用，请登录LDP FLY ADS鸿蒙账号登录以获取完整体验");
                  Text.fontSize(14);
                  Text.fontColor({
                    "id": 125829216,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.textAlign(TextAlign.Center);
                }, Text);
                Text.pop();
                Column.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  Row.width("100%");
                  Row.margin({
                    "bottom": 30
                  });
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Button.createWithLabel("设置背景");
                  globalThis.Context.animation({
                    "duration": 500,
                    "curve": Curve.EaseInOut,
                    "delay": 650
                  });
                  Button.fontSize(16);
                  Button.fontColor({
                    "id": 125829210,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Button.backgroundColor({
                    "id": 125829510,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Button.borderRadius(25);
                  Button.layoutWeight(1);
                  Button.height(45);
                  Button.margin({
                    "right": 5
                  });
                  Button.onClick(function () {
                    local_1_0.selectBackground();
                  });
                  Button.scale({
                    "x": local_1_0.userProfileAnimation ? 1 : 0.8,
                    "y": local_1_0.userProfileAnimation ? 1 : 0.8
                  });
                  Button.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                  globalThis.Context.animation(null);
                  Button.shadow({
                    "radius": 5,
                    "color": "#00000033",
                    "offsetX": 0,
                    "offsetY": 2
                  });
                }, Button);
                Button.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  If.create();
                  if (local_1_0.backgroundUri) {
                    local_1_0.ifElseBranchUpdateFunction(0, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Button.createWithLabel("重置");
                        globalThis.Context.animation({
                          "duration": 500,
                          "curve": Curve.EaseInOut,
                          "delay": 700
                        });
                        Button.fontSize(16);
                        Button.fontColor({
                          "id": 125829210,
                          "type": 10001,
                          "params": [],
                          "bundleName": "com.example.ldpflyefb",
                          "moduleName": "entry"
                        });
                        Button.backgroundColor({
                          "id": 125829510,
                          "type": 10001,
                          "params": [],
                          "bundleName": "com.example.ldpflyefb",
                          "moduleName": "entry"
                        });
                        Button.borderRadius(25);
                        Button.layoutWeight(1);
                        Button.height(45);
                        Button.margin({
                          "left": 5
                        });
                        Button.onClick(function () {
                          local_1_0.resetBackground();
                        });
                        Button.scale({
                          "x": local_1_0.userProfileAnimation ? 1 : 0.8,
                          "y": local_1_0.userProfileAnimation ? 1 : 0.8
                        });
                        Button.opacity(local_1_0.userProfileAnimation ? 1 : 0);
                        globalThis.Context.animation(null);
                        Button.shadow({
                          "radius": 5,
                          "color": "#00000033",
                          "offsetX": 0,
                          "offsetY": 2
                        });
                        Button.border({
                          "width": 1,
                          "color": {
                            "id": 125829216,
                            "type": 10001,
                            "params": [],
                            "bundleName": "com.example.ldpflyefb",
                            "moduleName": "entry"
                          }
                        });
                      }, Button);
                      Button.pop();
                    });
                  } else {
                    local_1_0.ifElseBranchUpdateFunction(1, function () {});
                  }
                }, If);
                If.pop();
                Row.pop();
                Column.pop();
              });
            }
          }, If);
          If.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("退出登录");
            globalThis.Context.animation({
              "duration": 500,
              "curve": Curve.EaseInOut,
              "delay": 750
            });
            Button.fontSize(16);
            Button.fontColor({
              "id": 125829213,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.backgroundColor("#ff4d4d");
            Button.borderRadius(25);
            Button.width("90%");
            Button.height(45);
            Button.margin({
              "bottom": 30
            });
            Button.onClick(function () {
              local_1_0.confirmLogout();
            });
            Button.scale({
              "x": local_1_0.userProfileAnimation ? 1 : 0.8,
              "y": local_1_0.userProfileAnimation ? 1 : 0.8
            });
            Button.opacity(local_1_0.userProfileAnimation ? 1 : 0);
            globalThis.Context.animation(null);
            Button.shadow({
              "radius": 5,
              "color": "#00000033",
              "offsetX": 0,
              "offsetY": 2
            });
          }, Button);
          Button.pop();
          Column.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.alignItems(HorizontalAlign.Center);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Image.create({
              "id": 16777351,
              "type": 20000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Image.width(100);
            Image.height(100);
            Image.borderRadius(50);
            Image.margin({
              "top": 80,
              "bottom": 20
            });
          }, Image);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("您尚未登录");
            Text.fontSize(20);
            Text.fontColor({
              "id": 125829210,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.fontWeight(FontWeight.Bold);
            Text.margin({
              "bottom": 10
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("请先登录以查看个人信息");
            Text.fontSize(16);
            Text.fontColor({
              "id": 125829216,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.margin({
              "bottom": 30
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("前往登录");
            Button.fontSize(16);
            Button.fontColor({
              "id": 125829213,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.backgroundColor("#007DFF");
            Button.borderRadius(25);
            Button.width("80%");
            Button.height(45);
            Button.margin({
              "bottom": 50
            });
            Button.onClick(function () {
              local_1_0.navigateToLoginPage();
            });
            Button.shadow({
              "radius": 5,
              "color": "#00000033",
              "offsetX": 0,
              "offsetY": 2
            });
          }, Button);
          Button.pop();
          Column.pop();
        });
      }
    }, If);
    If.pop();
    Column.pop();
    Scroll.pop();
    HdsNavigation.pop();
    Column.pop();
    Stack.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new UserProfilePage(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/UserProfilePage",
  "pageFullPath": "entry/src/main/ets/pages/UserProfilePage",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
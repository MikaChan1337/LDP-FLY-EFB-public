/*
* class name:L&entry/src/main/ets/pages/Index&;
* Source code created from a .abc file.
*/
import { Constants } from "@normalized:N&&&entry/src/main/ets/common/Constants&";
import { FunctionComponent } from "@bundle:com.huawei.hmsapp.hiai.hsp/agentKitHsp/Index";
import { FunctionController } from "@bundle:com.huawei.hmsapp.hiai.hsp/agentKitHsp/Index";
import GrayScaleDates from "@normalized:N&&&entry/src/main/ets/utils/GrayScaleDates&";
import { HdsNavigation } from "@hms:hds.hdsBaseComponent";
import { HdsNavigationTitleMode } from "@hms:hds.hdsBaseComponent";
import { HdsSnackBar } from "@bundle:com.huawei.hmos.hdscomponent/HdsComponent/ets/pages/HdsSnackBar";
import { HdsTabs } from "@hms:hds.hdsBaseComponent";
import { HdsTabsController } from "@hms:hds.hdsBaseComponent";
import { IconStyleMode } from "@hms:hds.hdsBaseComponent";
import { LiveViewController } from "@normalized:N&&&entry/src/main/ets/utils/LiveViewUtil1&";
import { MapComponent } from "@bundle:com.huawei.hms.mapservice.kit/mapLibrary/ets/MapComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { SnackBarOperationType } from "@bundle:com.huawei.hmos.hdscomponent/HdsComponent/ets/pages/HdsSnackBar";
import { VipSheetContent } from "@normalized:N&&&entry/src/main/ets/components/VipSheet&";
import curves from "@native:ohos.curves";
import { hdsEffect } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import hilog from "@ohos:hilog";
import http from "@ohos:net.http";
import mapCommon from "@bundle:com.huawei.hms.mapservice.kit/mapLibrary/ets/mapCommon";
import photoAccessHelper from "@ohos:file.photoAccessHelper";
import preferences from "@ohos:data.preferences";
import promptAction from "@ohos:promptAction";
import router from "@ohos:router";
import uiMaterial from "@ohos:arkui.uiMaterial";
import webview from "@ohos:web.webview";
let local_0_0;
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
PersistentStorage.persistProp("agreedState", 0);
PersistentStorage.persistProp("flag", false);
local_0_0 = {
  "background": "#0a0a0a",
  "headerBg": "#1e1e1e",
  "cardBg": "#1e1e1e",
  "textPrimary": "#ffffff",
  "textSecondary": "#f0f0f0",
  "buttonSuccess": "#00ff99",
  "buttonDanger": "#ff0000",
  "highlightColor": "#ff4d4d"
};
class Index extends ViewPU {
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
    v1.TAG = "Index";
    v1.__message = new ObservedPropertySimplePU("LDP FLY EFB", v1, "message");
    v1.__subTitle = new ObservedPropertySimplePU("HarmonyOS 7", v1, "subTitle");
    v1.__isSidebarVisible = new ObservedPropertySimplePU(false, v1, "isSidebarVisible");
    v1.__isInfoCardVisible = new ObservedPropertySimplePU(false, v1, "isInfoCardVisible");
    v1.__pilotCount = new ObservedPropertySimplePU(0, v1, "pilotCount");
    v1.__atcCount = new ObservedPropertySimplePU(0, v1, "atcCount");
    v1.__currentTime = new ObservedPropertySimplePU("", v1, "currentTime");
    v1.__selectedFlight = new ObservedPropertyObjectPU(null, v1, "selectedFlight");
    v1.__atcUser = new ObservedPropertyObjectPU(null, v1, "atcUser");
    v1.__currentIndex = new ObservedPropertySimplePU(0, v1, "currentIndex");
    v1.__mapLoadingProgress = new ObservedPropertySimplePU(0, v1, "mapLoadingProgress");
    v1.__isMapLoading = new ObservedPropertySimplePU(true, v1, "isMapLoading");
    v1.__showIntro = new ObservedPropertySimplePU(true, v1, "showIntro");
    v1.__introPageIndex = new ObservedPropertySimplePU(0, v1, "introPageIndex");
    v1.__introAnimationTriggered = new ObservedPropertySimplePU(false, v1, "introAnimationTriggered");
    v1.__pageTransitioning = new ObservedPropertySimplePU(false, v1, "pageTransitioning");
    v1.__prevButtonHovered = new ObservedPropertySimplePU(false, v1, "prevButtonHovered");
    v1.__nextButtonHovered = new ObservedPropertySimplePU(false, v1, "nextButtonHovered");
    v1.__startButtonHovered = new ObservedPropertySimplePU(false, v1, "startButtonHovered");
    v1.__transitionToMain = new ObservedPropertySimplePU(false, v1, "transitionToMain");
    v1.__transitionCompleted = new ObservedPropertySimplePU(false, v1, "transitionCompleted");
    v1.__showWelcomeDialog = new ObservedPropertySimplePU(false, v1, "showWelcomeDialog");
    v1.__isReadButtonPressed = new ObservedPropertySimplePU(false, v1, "isReadButtonPressed");
    v1.__mainContentLoaded = new ObservedPropertySimplePU(false, v1, "mainContentLoaded");
    v1.__isSheetShow = new ObservedPropertySimplePU(false, v1, "isSheetShow");
    v1.__isUpdateContentSheetShow = new ObservedPropertySimplePU(false, v1, "isUpdateContentSheetShow");
    v1.__systemInfoPressed = new ObservedPropertySimplePU(false, v1, "systemInfoPressed");
    v1.__clearDataPressed = new ObservedPropertySimplePU(false, v1, "clearDataPressed");
    v1.__resetIntroPressed = new ObservedPropertySimplePU(false, v1, "resetIntroPressed");
    v1.__instructionPressed = new ObservedPropertySimplePU(false, v1, "instructionPressed");
    v1.__updateContentPressed = new ObservedPropertySimplePU(false, v1, "updateContentPressed");
    v1.__accountManagementPressed = new ObservedPropertySimplePU(false, v1, "accountManagementPressed");
    v1.__isUserLoggedIn = new ObservedPropertySimplePU(false, v1, "isUserLoggedIn");
    v1.__userAvatarUrl = new ObservedPropertySimplePU("", v1, "userAvatarUrl");
    v1.__userNickname = new ObservedPropertySimplePU("未登录", v1, "userNickname");
    v1.__showVipSheet = new ObservedPropertySimplePU(false, v1, "showVipSheet");
    v1.__pressedTabIndex = new ObservedPropertySimplePU(-1, v1, "pressedTabIndex");
    v1.__marketButtonIlluminatedType = new ObservedPropertySimplePU(hdsEffect.PointLightIlluminatedType.NONE, v1, "marketButtonIlluminatedType");
    v1.__commentButtonIlluminatedType = new ObservedPropertySimplePU(hdsEffect.PointLightIlluminatedType.NONE, v1, "commentButtonIlluminatedType");
    v1.__marketButtonPressed = new ObservedPropertySimplePU(false, v1, "marketButtonPressed");
    v1.__commentButtonPressed = new ObservedPropertySimplePU(false, v1, "commentButtonPressed");
    v1.__hdsTestButtonPressed = new ObservedPropertySimplePU(false, v1, "hdsTestButtonPressed");
    v1.__grayscaleValue = new ObservedPropertySimplePU(0, v1, "grayscaleValue");
    v1.__newButtonPressed = new ObservedPropertySimplePU(false, v1, "newButtonPressed");
    v1.__showPrivacyPolicy = new ObservedPropertySimplePU(false, v1, "showPrivacyPolicy");
    v1.previousOnlineUsers = new Map();
    v1.tabsController = new TabsController();
    v1.webviewController = new webview.WebviewController();
    v1.__checklistButtonPressed = new ObservedPropertySimplePU(false, v1, "checklistButtonPressed");
    v1.__mapButtonPressed = new ObservedPropertySimplePU(false, v1, "mapButtonPressed");
    v1.__aiButtonPressed = new ObservedPropertySimplePU(false, v1, "aiButtonPressed");
    v1.liveController = new LiveViewController();
    v1.__hdsSnackBar = new ObservedPropertyObjectPU(new HdsSnackBar(v1.getUIContext()), v1, "hdsSnackBar");
    v1.__userCardFlowLightController = new ObservedPropertyObjectPU(new hdsEffect.ShaderEffectController(), v1, "userCardFlowLightController");
    v1.__introFlowLightController = new ObservedPropertyObjectPU(new hdsEffect.ShaderEffectController(), v1, "introFlowLightController");
    v1.__liveViewButtonPressed = new ObservedPropertySimplePU(false, v1, "liveViewButtonPressed");
    v1.__flightPlanButtonPressed = new ObservedPropertySimplePU(false, v1, "flightPlanButtonPressed");
    v1.__activitySignupButtonPressed = new ObservedPropertySimplePU(false, v1, "activitySignupButtonPressed");
    v1.__routeSignupButtonPressed = new ObservedPropertySimplePU(false, v1, "routeSignupButtonPressed");
    v1.__AirMapButtonPressed = new ObservedPropertySimplePU(false, v1, "AirMapButtonPressed");
    v1.__showIndexBackgroundOptions = new ObservedPropertySimplePU(false, v1, "showIndexBackgroundOptions");
    v1.__indexBackgroundOptionsVisible = new ObservedPropertySimplePU(false, v1, "indexBackgroundOptionsVisible");
    v1.__selectedIndexBackground = new ObservedPropertySimplePU("", v1, "selectedIndexBackground");
    v1.__chartQueryButtonPressed = new ObservedPropertySimplePU(false, v1, "chartQueryButtonPressed");
    v1.__customPageButtonPressed = new ObservedPropertySimplePU(false, v1, "customPageButtonPressed");
    v1.__floatBallButtonPressed = new ObservedPropertySimplePU(false, v1, "floatBallButtonPressed");
    v1.__weatherButtonPressed = new ObservedPropertySimplePU(false, v1, "weatherButtonPressed");
    v1.__linkButtonPressed = new ObservedPropertySimplePU(false, v1, "linkButtonPressed");
    v1.__prevButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "prevButtonLightIntensity");
    v1.__nextButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "nextButtonLightIntensity");
    v1.__startButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "startButtonLightIntensity");
    v1.aiAgentController = new FunctionController();
    v1.__isAgentSupport = new ObservedPropertySimplePU(false, v1, "isAgentSupport");
    v1.mapOptions = undefined;
    v1.callback = undefined;
    v1.mapController = undefined;
    v1.mapEventManager = undefined;
    v1.__homeMapWebMode = v1.createStorageLink("homeMapWebMode", false, "homeMapWebMode");
    v1.__firAreas = new ObservedPropertyObjectPU([], v1, "firAreas");
    v1.__firAreaPolygons = new ObservedPropertyObjectPU(new Map(), v1, "firAreaPolygons");
    v1.__firAreaAnnotations = new ObservedPropertyObjectPU(new Map(), v1, "firAreaAnnotations");
    v1.hdsTabsController = new HdsTabsController();
    v1.__huaweiAvatar = new ObservedPropertySimplePU("", v1, "huaweiAvatar");
    v1.__huaweiNickname = new ObservedPropertySimplePU("", v1, "huaweiNickname");
    v1.__isAvatarLoaded = new ObservedPropertySimplePU(false, v1, "isAvatarLoaded");
    v1.scrollerForScroll = new Scroller();
    v1.__menus = new ObservedPropertyObjectPU(v1.buildMenus({
      "id": 16777351,
      "type": 20000,
      "params": [],
      "bundleName": "com.example.ldpflyefb",
      "moduleName": "entry"
    }), v1, "menus");
    v1.onAgentOpenedCallback = function () {
      hilog.info(1, "AgentExample", "agent dialog opened callback");
    };
    v1.onAgentClosedCallback = function () {
      hilog.info(1, "AgentExample", "agent dialog closed callback");
    };
    v1.setInitiallyProvidedValue(p1);
    v1.finalizeConstruction();
    return v1;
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
    if (p0.isSidebarVisible !== undefined) {
      this.isSidebarVisible = p0.isSidebarVisible;
    }
    if (p0.isInfoCardVisible !== undefined) {
      this.isInfoCardVisible = p0.isInfoCardVisible;
    }
    if (p0.pilotCount !== undefined) {
      this.pilotCount = p0.pilotCount;
    }
    if (p0.atcCount !== undefined) {
      this.atcCount = p0.atcCount;
    }
    if (p0.currentTime !== undefined) {
      this.currentTime = p0.currentTime;
    }
    if (p0.selectedFlight !== undefined) {
      this.selectedFlight = p0.selectedFlight;
    }
    if (p0.atcUser !== undefined) {
      this.atcUser = p0.atcUser;
    }
    if (p0.currentIndex !== undefined) {
      this.currentIndex = p0.currentIndex;
    }
    if (p0.mapLoadingProgress !== undefined) {
      this.mapLoadingProgress = p0.mapLoadingProgress;
    }
    if (p0.isMapLoading !== undefined) {
      this.isMapLoading = p0.isMapLoading;
    }
    if (p0.showIntro !== undefined) {
      this.showIntro = p0.showIntro;
    }
    if (p0.introPageIndex !== undefined) {
      this.introPageIndex = p0.introPageIndex;
    }
    if (p0.introAnimationTriggered !== undefined) {
      this.introAnimationTriggered = p0.introAnimationTriggered;
    }
    if (p0.pageTransitioning !== undefined) {
      this.pageTransitioning = p0.pageTransitioning;
    }
    if (p0.prevButtonHovered !== undefined) {
      this.prevButtonHovered = p0.prevButtonHovered;
    }
    if (p0.nextButtonHovered !== undefined) {
      this.nextButtonHovered = p0.nextButtonHovered;
    }
    if (p0.startButtonHovered !== undefined) {
      this.startButtonHovered = p0.startButtonHovered;
    }
    if (p0.transitionToMain !== undefined) {
      this.transitionToMain = p0.transitionToMain;
    }
    if (p0.transitionCompleted !== undefined) {
      this.transitionCompleted = p0.transitionCompleted;
    }
    if (p0.showWelcomeDialog !== undefined) {
      this.showWelcomeDialog = p0.showWelcomeDialog;
    }
    if (p0.isReadButtonPressed !== undefined) {
      this.isReadButtonPressed = p0.isReadButtonPressed;
    }
    if (p0.mainContentLoaded !== undefined) {
      this.mainContentLoaded = p0.mainContentLoaded;
    }
    if (p0.isSheetShow !== undefined) {
      this.isSheetShow = p0.isSheetShow;
    }
    if (p0.isUpdateContentSheetShow !== undefined) {
      this.isUpdateContentSheetShow = p0.isUpdateContentSheetShow;
    }
    if (p0.systemInfoPressed !== undefined) {
      this.systemInfoPressed = p0.systemInfoPressed;
    }
    if (p0.clearDataPressed !== undefined) {
      this.clearDataPressed = p0.clearDataPressed;
    }
    if (p0.resetIntroPressed !== undefined) {
      this.resetIntroPressed = p0.resetIntroPressed;
    }
    if (p0.instructionPressed !== undefined) {
      this.instructionPressed = p0.instructionPressed;
    }
    if (p0.updateContentPressed !== undefined) {
      this.updateContentPressed = p0.updateContentPressed;
    }
    if (p0.accountManagementPressed !== undefined) {
      this.accountManagementPressed = p0.accountManagementPressed;
    }
    if (p0.isUserLoggedIn !== undefined) {
      this.isUserLoggedIn = p0.isUserLoggedIn;
    }
    if (p0.userAvatarUrl !== undefined) {
      this.userAvatarUrl = p0.userAvatarUrl;
    }
    if (p0.userNickname !== undefined) {
      this.userNickname = p0.userNickname;
    }
    if (p0.showVipSheet !== undefined) {
      this.showVipSheet = p0.showVipSheet;
    }
    if (p0.pressedTabIndex !== undefined) {
      this.pressedTabIndex = p0.pressedTabIndex;
    }
    if (p0.marketButtonIlluminatedType !== undefined) {
      this.marketButtonIlluminatedType = p0.marketButtonIlluminatedType;
    }
    if (p0.commentButtonIlluminatedType !== undefined) {
      this.commentButtonIlluminatedType = p0.commentButtonIlluminatedType;
    }
    if (p0.marketButtonPressed !== undefined) {
      this.marketButtonPressed = p0.marketButtonPressed;
    }
    if (p0.commentButtonPressed !== undefined) {
      this.commentButtonPressed = p0.commentButtonPressed;
    }
    if (p0.hdsTestButtonPressed !== undefined) {
      this.hdsTestButtonPressed = p0.hdsTestButtonPressed;
    }
    if (p0.grayscaleValue !== undefined) {
      this.grayscaleValue = p0.grayscaleValue;
    }
    if (p0.newButtonPressed !== undefined) {
      this.newButtonPressed = p0.newButtonPressed;
    }
    if (p0.showPrivacyPolicy !== undefined) {
      this.showPrivacyPolicy = p0.showPrivacyPolicy;
    }
    if (p0.previousOnlineUsers !== undefined) {
      this.previousOnlineUsers = p0.previousOnlineUsers;
    }
    if (p0.tabsController !== undefined) {
      this.tabsController = p0.tabsController;
    }
    if (p0.webviewController !== undefined) {
      this.webviewController = p0.webviewController;
    }
    if (p0.checklistButtonPressed !== undefined) {
      this.checklistButtonPressed = p0.checklistButtonPressed;
    }
    if (p0.mapButtonPressed !== undefined) {
      this.mapButtonPressed = p0.mapButtonPressed;
    }
    if (p0.aiButtonPressed !== undefined) {
      this.aiButtonPressed = p0.aiButtonPressed;
    }
    if (p0.liveController !== undefined) {
      this.liveController = p0.liveController;
    }
    if (p0.hdsSnackBar !== undefined) {
      this.hdsSnackBar = p0.hdsSnackBar;
    }
    if (p0.userCardFlowLightController !== undefined) {
      this.userCardFlowLightController = p0.userCardFlowLightController;
    }
    if (p0.introFlowLightController !== undefined) {
      this.introFlowLightController = p0.introFlowLightController;
    }
    if (p0.liveViewButtonPressed !== undefined) {
      this.liveViewButtonPressed = p0.liveViewButtonPressed;
    }
    if (p0.flightPlanButtonPressed !== undefined) {
      this.flightPlanButtonPressed = p0.flightPlanButtonPressed;
    }
    if (p0.activitySignupButtonPressed !== undefined) {
      this.activitySignupButtonPressed = p0.activitySignupButtonPressed;
    }
    if (p0.routeSignupButtonPressed !== undefined) {
      this.routeSignupButtonPressed = p0.routeSignupButtonPressed;
    }
    if (p0.AirMapButtonPressed !== undefined) {
      this.AirMapButtonPressed = p0.AirMapButtonPressed;
    }
    if (p0.showIndexBackgroundOptions !== undefined) {
      this.showIndexBackgroundOptions = p0.showIndexBackgroundOptions;
    }
    if (p0.indexBackgroundOptionsVisible !== undefined) {
      this.indexBackgroundOptionsVisible = p0.indexBackgroundOptionsVisible;
    }
    if (p0.selectedIndexBackground !== undefined) {
      this.selectedIndexBackground = p0.selectedIndexBackground;
    }
    if (p0.chartQueryButtonPressed !== undefined) {
      this.chartQueryButtonPressed = p0.chartQueryButtonPressed;
    }
    if (p0.customPageButtonPressed !== undefined) {
      this.customPageButtonPressed = p0.customPageButtonPressed;
    }
    if (p0.floatBallButtonPressed !== undefined) {
      this.floatBallButtonPressed = p0.floatBallButtonPressed;
    }
    if (p0.weatherButtonPressed !== undefined) {
      this.weatherButtonPressed = p0.weatherButtonPressed;
    }
    if (p0.linkButtonPressed !== undefined) {
      this.linkButtonPressed = p0.linkButtonPressed;
    }
    if (p0.prevButtonLightIntensity !== undefined) {
      this.prevButtonLightIntensity = p0.prevButtonLightIntensity;
    }
    if (p0.nextButtonLightIntensity !== undefined) {
      this.nextButtonLightIntensity = p0.nextButtonLightIntensity;
    }
    if (p0.startButtonLightIntensity !== undefined) {
      this.startButtonLightIntensity = p0.startButtonLightIntensity;
    }
    if (p0.aiAgentController !== undefined) {
      this.aiAgentController = p0.aiAgentController;
    }
    if (p0.isAgentSupport !== undefined) {
      this.isAgentSupport = p0.isAgentSupport;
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
    if (p0.mapEventManager !== undefined) {
      this.mapEventManager = p0.mapEventManager;
    }
    if (p0.firAreas !== undefined) {
      this.firAreas = p0.firAreas;
    }
    if (p0.firAreaPolygons !== undefined) {
      this.firAreaPolygons = p0.firAreaPolygons;
    }
    if (p0.firAreaAnnotations !== undefined) {
      this.firAreaAnnotations = p0.firAreaAnnotations;
    }
    if (p0.hdsTabsController !== undefined) {
      this.hdsTabsController = p0.hdsTabsController;
    }
    if (p0.huaweiAvatar !== undefined) {
      this.huaweiAvatar = p0.huaweiAvatar;
    }
    if (p0.huaweiNickname !== undefined) {
      this.huaweiNickname = p0.huaweiNickname;
    }
    if (p0.isAvatarLoaded !== undefined) {
      this.isAvatarLoaded = p0.isAvatarLoaded;
    }
    if (p0.scrollerForScroll !== undefined) {
      this.scrollerForScroll = p0.scrollerForScroll;
    }
    if (p0.menus !== undefined) {
      this.menus = p0.menus;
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
    this.__message.purgeDependencyOnElmtId(p0);
    this.__subTitle.purgeDependencyOnElmtId(p0);
    this.__isSidebarVisible.purgeDependencyOnElmtId(p0);
    this.__isInfoCardVisible.purgeDependencyOnElmtId(p0);
    this.__pilotCount.purgeDependencyOnElmtId(p0);
    this.__atcCount.purgeDependencyOnElmtId(p0);
    this.__currentTime.purgeDependencyOnElmtId(p0);
    this.__selectedFlight.purgeDependencyOnElmtId(p0);
    this.__atcUser.purgeDependencyOnElmtId(p0);
    this.__currentIndex.purgeDependencyOnElmtId(p0);
    this.__mapLoadingProgress.purgeDependencyOnElmtId(p0);
    this.__isMapLoading.purgeDependencyOnElmtId(p0);
    this.__showIntro.purgeDependencyOnElmtId(p0);
    this.__introPageIndex.purgeDependencyOnElmtId(p0);
    this.__introAnimationTriggered.purgeDependencyOnElmtId(p0);
    this.__pageTransitioning.purgeDependencyOnElmtId(p0);
    this.__prevButtonHovered.purgeDependencyOnElmtId(p0);
    this.__nextButtonHovered.purgeDependencyOnElmtId(p0);
    this.__startButtonHovered.purgeDependencyOnElmtId(p0);
    this.__transitionToMain.purgeDependencyOnElmtId(p0);
    this.__transitionCompleted.purgeDependencyOnElmtId(p0);
    this.__showWelcomeDialog.purgeDependencyOnElmtId(p0);
    this.__isReadButtonPressed.purgeDependencyOnElmtId(p0);
    this.__mainContentLoaded.purgeDependencyOnElmtId(p0);
    this.__isSheetShow.purgeDependencyOnElmtId(p0);
    this.__isUpdateContentSheetShow.purgeDependencyOnElmtId(p0);
    this.__systemInfoPressed.purgeDependencyOnElmtId(p0);
    this.__clearDataPressed.purgeDependencyOnElmtId(p0);
    this.__resetIntroPressed.purgeDependencyOnElmtId(p0);
    this.__instructionPressed.purgeDependencyOnElmtId(p0);
    this.__updateContentPressed.purgeDependencyOnElmtId(p0);
    this.__accountManagementPressed.purgeDependencyOnElmtId(p0);
    this.__isUserLoggedIn.purgeDependencyOnElmtId(p0);
    this.__userAvatarUrl.purgeDependencyOnElmtId(p0);
    this.__userNickname.purgeDependencyOnElmtId(p0);
    this.__showVipSheet.purgeDependencyOnElmtId(p0);
    this.__pressedTabIndex.purgeDependencyOnElmtId(p0);
    this.__marketButtonIlluminatedType.purgeDependencyOnElmtId(p0);
    this.__commentButtonIlluminatedType.purgeDependencyOnElmtId(p0);
    this.__marketButtonPressed.purgeDependencyOnElmtId(p0);
    this.__commentButtonPressed.purgeDependencyOnElmtId(p0);
    this.__hdsTestButtonPressed.purgeDependencyOnElmtId(p0);
    this.__grayscaleValue.purgeDependencyOnElmtId(p0);
    this.__newButtonPressed.purgeDependencyOnElmtId(p0);
    this.__showPrivacyPolicy.purgeDependencyOnElmtId(p0);
    this.__checklistButtonPressed.purgeDependencyOnElmtId(p0);
    this.__mapButtonPressed.purgeDependencyOnElmtId(p0);
    this.__aiButtonPressed.purgeDependencyOnElmtId(p0);
    this.__hdsSnackBar.purgeDependencyOnElmtId(p0);
    this.__userCardFlowLightController.purgeDependencyOnElmtId(p0);
    this.__introFlowLightController.purgeDependencyOnElmtId(p0);
    this.__liveViewButtonPressed.purgeDependencyOnElmtId(p0);
    this.__flightPlanButtonPressed.purgeDependencyOnElmtId(p0);
    this.__activitySignupButtonPressed.purgeDependencyOnElmtId(p0);
    this.__routeSignupButtonPressed.purgeDependencyOnElmtId(p0);
    this.__AirMapButtonPressed.purgeDependencyOnElmtId(p0);
    this.__showIndexBackgroundOptions.purgeDependencyOnElmtId(p0);
    this.__indexBackgroundOptionsVisible.purgeDependencyOnElmtId(p0);
    this.__selectedIndexBackground.purgeDependencyOnElmtId(p0);
    this.__chartQueryButtonPressed.purgeDependencyOnElmtId(p0);
    this.__customPageButtonPressed.purgeDependencyOnElmtId(p0);
    this.__floatBallButtonPressed.purgeDependencyOnElmtId(p0);
    this.__weatherButtonPressed.purgeDependencyOnElmtId(p0);
    this.__linkButtonPressed.purgeDependencyOnElmtId(p0);
    this.__prevButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__nextButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__startButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__isAgentSupport.purgeDependencyOnElmtId(p0);
    this.__homeMapWebMode.purgeDependencyOnElmtId(p0);
    this.__firAreas.purgeDependencyOnElmtId(p0);
    this.__firAreaPolygons.purgeDependencyOnElmtId(p0);
    this.__firAreaAnnotations.purgeDependencyOnElmtId(p0);
    this.__huaweiAvatar.purgeDependencyOnElmtId(p0);
    this.__huaweiNickname.purgeDependencyOnElmtId(p0);
    this.__isAvatarLoaded.purgeDependencyOnElmtId(p0);
    this.__menus.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__message.aboutToBeDeleted();
    this.__subTitle.aboutToBeDeleted();
    this.__isSidebarVisible.aboutToBeDeleted();
    this.__isInfoCardVisible.aboutToBeDeleted();
    this.__pilotCount.aboutToBeDeleted();
    this.__atcCount.aboutToBeDeleted();
    this.__currentTime.aboutToBeDeleted();
    this.__selectedFlight.aboutToBeDeleted();
    this.__atcUser.aboutToBeDeleted();
    this.__currentIndex.aboutToBeDeleted();
    this.__mapLoadingProgress.aboutToBeDeleted();
    this.__isMapLoading.aboutToBeDeleted();
    this.__showIntro.aboutToBeDeleted();
    this.__introPageIndex.aboutToBeDeleted();
    this.__introAnimationTriggered.aboutToBeDeleted();
    this.__pageTransitioning.aboutToBeDeleted();
    this.__prevButtonHovered.aboutToBeDeleted();
    this.__nextButtonHovered.aboutToBeDeleted();
    this.__startButtonHovered.aboutToBeDeleted();
    this.__transitionToMain.aboutToBeDeleted();
    this.__transitionCompleted.aboutToBeDeleted();
    this.__showWelcomeDialog.aboutToBeDeleted();
    this.__isReadButtonPressed.aboutToBeDeleted();
    this.__mainContentLoaded.aboutToBeDeleted();
    this.__isSheetShow.aboutToBeDeleted();
    this.__isUpdateContentSheetShow.aboutToBeDeleted();
    this.__systemInfoPressed.aboutToBeDeleted();
    this.__clearDataPressed.aboutToBeDeleted();
    this.__resetIntroPressed.aboutToBeDeleted();
    this.__instructionPressed.aboutToBeDeleted();
    this.__updateContentPressed.aboutToBeDeleted();
    this.__accountManagementPressed.aboutToBeDeleted();
    this.__isUserLoggedIn.aboutToBeDeleted();
    this.__userAvatarUrl.aboutToBeDeleted();
    this.__userNickname.aboutToBeDeleted();
    this.__showVipSheet.aboutToBeDeleted();
    this.__pressedTabIndex.aboutToBeDeleted();
    this.__marketButtonIlluminatedType.aboutToBeDeleted();
    this.__commentButtonIlluminatedType.aboutToBeDeleted();
    this.__marketButtonPressed.aboutToBeDeleted();
    this.__commentButtonPressed.aboutToBeDeleted();
    this.__hdsTestButtonPressed.aboutToBeDeleted();
    this.__grayscaleValue.aboutToBeDeleted();
    this.__newButtonPressed.aboutToBeDeleted();
    this.__showPrivacyPolicy.aboutToBeDeleted();
    this.__checklistButtonPressed.aboutToBeDeleted();
    this.__mapButtonPressed.aboutToBeDeleted();
    this.__aiButtonPressed.aboutToBeDeleted();
    this.__hdsSnackBar.aboutToBeDeleted();
    this.__userCardFlowLightController.aboutToBeDeleted();
    this.__introFlowLightController.aboutToBeDeleted();
    this.__liveViewButtonPressed.aboutToBeDeleted();
    this.__flightPlanButtonPressed.aboutToBeDeleted();
    this.__activitySignupButtonPressed.aboutToBeDeleted();
    this.__routeSignupButtonPressed.aboutToBeDeleted();
    this.__AirMapButtonPressed.aboutToBeDeleted();
    this.__showIndexBackgroundOptions.aboutToBeDeleted();
    this.__indexBackgroundOptionsVisible.aboutToBeDeleted();
    this.__selectedIndexBackground.aboutToBeDeleted();
    this.__chartQueryButtonPressed.aboutToBeDeleted();
    this.__customPageButtonPressed.aboutToBeDeleted();
    this.__floatBallButtonPressed.aboutToBeDeleted();
    this.__weatherButtonPressed.aboutToBeDeleted();
    this.__linkButtonPressed.aboutToBeDeleted();
    this.__prevButtonLightIntensity.aboutToBeDeleted();
    this.__nextButtonLightIntensity.aboutToBeDeleted();
    this.__startButtonLightIntensity.aboutToBeDeleted();
    this.__isAgentSupport.aboutToBeDeleted();
    this.__homeMapWebMode.aboutToBeDeleted();
    this.__firAreas.aboutToBeDeleted();
    this.__firAreaPolygons.aboutToBeDeleted();
    this.__firAreaAnnotations.aboutToBeDeleted();
    this.__huaweiAvatar.aboutToBeDeleted();
    this.__huaweiNickname.aboutToBeDeleted();
    this.__isAvatarLoaded.aboutToBeDeleted();
    this.__menus.aboutToBeDeleted();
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
  get isSidebarVisible() {
    return this.__isSidebarVisible.get();
  }
  set isSidebarVisible(p0) {
    this.__isSidebarVisible.set(p0);
  }
  get isInfoCardVisible() {
    return this.__isInfoCardVisible.get();
  }
  set isInfoCardVisible(p0) {
    this.__isInfoCardVisible.set(p0);
  }
  get pilotCount() {
    return this.__pilotCount.get();
  }
  set pilotCount(p0) {
    this.__pilotCount.set(p0);
  }
  get atcCount() {
    return this.__atcCount.get();
  }
  set atcCount(p0) {
    this.__atcCount.set(p0);
  }
  get currentTime() {
    return this.__currentTime.get();
  }
  set currentTime(p0) {
    this.__currentTime.set(p0);
  }
  get selectedFlight() {
    return this.__selectedFlight.get();
  }
  set selectedFlight(p0) {
    this.__selectedFlight.set(p0);
  }
  get atcUser() {
    return this.__atcUser.get();
  }
  set atcUser(p0) {
    this.__atcUser.set(p0);
  }
  get currentIndex() {
    return this.__currentIndex.get();
  }
  set currentIndex(p0) {
    this.__currentIndex.set(p0);
  }
  get mapLoadingProgress() {
    return this.__mapLoadingProgress.get();
  }
  set mapLoadingProgress(p0) {
    this.__mapLoadingProgress.set(p0);
  }
  get isMapLoading() {
    return this.__isMapLoading.get();
  }
  set isMapLoading(p0) {
    this.__isMapLoading.set(p0);
  }
  get showIntro() {
    return this.__showIntro.get();
  }
  set showIntro(p0) {
    this.__showIntro.set(p0);
  }
  get introPageIndex() {
    return this.__introPageIndex.get();
  }
  set introPageIndex(p0) {
    this.__introPageIndex.set(p0);
  }
  get introAnimationTriggered() {
    return this.__introAnimationTriggered.get();
  }
  set introAnimationTriggered(p0) {
    this.__introAnimationTriggered.set(p0);
  }
  get pageTransitioning() {
    return this.__pageTransitioning.get();
  }
  set pageTransitioning(p0) {
    this.__pageTransitioning.set(p0);
  }
  get prevButtonHovered() {
    return this.__prevButtonHovered.get();
  }
  set prevButtonHovered(p0) {
    this.__prevButtonHovered.set(p0);
  }
  get nextButtonHovered() {
    return this.__nextButtonHovered.get();
  }
  set nextButtonHovered(p0) {
    this.__nextButtonHovered.set(p0);
  }
  get startButtonHovered() {
    return this.__startButtonHovered.get();
  }
  set startButtonHovered(p0) {
    this.__startButtonHovered.set(p0);
  }
  get transitionToMain() {
    return this.__transitionToMain.get();
  }
  set transitionToMain(p0) {
    this.__transitionToMain.set(p0);
  }
  get transitionCompleted() {
    return this.__transitionCompleted.get();
  }
  set transitionCompleted(p0) {
    this.__transitionCompleted.set(p0);
  }
  get showWelcomeDialog() {
    return this.__showWelcomeDialog.get();
  }
  set showWelcomeDialog(p0) {
    this.__showWelcomeDialog.set(p0);
  }
  get isReadButtonPressed() {
    return this.__isReadButtonPressed.get();
  }
  set isReadButtonPressed(p0) {
    this.__isReadButtonPressed.set(p0);
  }
  get mainContentLoaded() {
    return this.__mainContentLoaded.get();
  }
  set mainContentLoaded(p0) {
    this.__mainContentLoaded.set(p0);
  }
  get isSheetShow() {
    return this.__isSheetShow.get();
  }
  set isSheetShow(p0) {
    this.__isSheetShow.set(p0);
  }
  get isUpdateContentSheetShow() {
    return this.__isUpdateContentSheetShow.get();
  }
  set isUpdateContentSheetShow(p0) {
    this.__isUpdateContentSheetShow.set(p0);
  }
  get systemInfoPressed() {
    return this.__systemInfoPressed.get();
  }
  set systemInfoPressed(p0) {
    this.__systemInfoPressed.set(p0);
  }
  get clearDataPressed() {
    return this.__clearDataPressed.get();
  }
  set clearDataPressed(p0) {
    this.__clearDataPressed.set(p0);
  }
  get resetIntroPressed() {
    return this.__resetIntroPressed.get();
  }
  set resetIntroPressed(p0) {
    this.__resetIntroPressed.set(p0);
  }
  get instructionPressed() {
    return this.__instructionPressed.get();
  }
  set instructionPressed(p0) {
    this.__instructionPressed.set(p0);
  }
  get updateContentPressed() {
    return this.__updateContentPressed.get();
  }
  set updateContentPressed(p0) {
    this.__updateContentPressed.set(p0);
  }
  get accountManagementPressed() {
    return this.__accountManagementPressed.get();
  }
  set accountManagementPressed(p0) {
    this.__accountManagementPressed.set(p0);
  }
  get isUserLoggedIn() {
    return this.__isUserLoggedIn.get();
  }
  set isUserLoggedIn(p0) {
    this.__isUserLoggedIn.set(p0);
  }
  get userAvatarUrl() {
    return this.__userAvatarUrl.get();
  }
  set userAvatarUrl(p0) {
    this.__userAvatarUrl.set(p0);
  }
  get userNickname() {
    return this.__userNickname.get();
  }
  set userNickname(p0) {
    this.__userNickname.set(p0);
  }
  get showVipSheet() {
    return this.__showVipSheet.get();
  }
  set showVipSheet(p0) {
    this.__showVipSheet.set(p0);
  }
  get pressedTabIndex() {
    return this.__pressedTabIndex.get();
  }
  set pressedTabIndex(p0) {
    this.__pressedTabIndex.set(p0);
  }
  get marketButtonIlluminatedType() {
    return this.__marketButtonIlluminatedType.get();
  }
  set marketButtonIlluminatedType(p0) {
    this.__marketButtonIlluminatedType.set(p0);
  }
  get commentButtonIlluminatedType() {
    return this.__commentButtonIlluminatedType.get();
  }
  set commentButtonIlluminatedType(p0) {
    this.__commentButtonIlluminatedType.set(p0);
  }
  get marketButtonPressed() {
    return this.__marketButtonPressed.get();
  }
  set marketButtonPressed(p0) {
    this.__marketButtonPressed.set(p0);
  }
  get commentButtonPressed() {
    return this.__commentButtonPressed.get();
  }
  set commentButtonPressed(p0) {
    this.__commentButtonPressed.set(p0);
  }
  get hdsTestButtonPressed() {
    return this.__hdsTestButtonPressed.get();
  }
  set hdsTestButtonPressed(p0) {
    this.__hdsTestButtonPressed.set(p0);
  }
  get grayscaleValue() {
    return this.__grayscaleValue.get();
  }
  set grayscaleValue(p0) {
    this.__grayscaleValue.set(p0);
  }
  get newButtonPressed() {
    return this.__newButtonPressed.get();
  }
  set newButtonPressed(p0) {
    this.__newButtonPressed.set(p0);
  }
  get showPrivacyPolicy() {
    return this.__showPrivacyPolicy.get();
  }
  set showPrivacyPolicy(p0) {
    this.__showPrivacyPolicy.set(p0);
  }
  get checklistButtonPressed() {
    return this.__checklistButtonPressed.get();
  }
  set checklistButtonPressed(p0) {
    this.__checklistButtonPressed.set(p0);
  }
  get mapButtonPressed() {
    return this.__mapButtonPressed.get();
  }
  set mapButtonPressed(p0) {
    this.__mapButtonPressed.set(p0);
  }
  get aiButtonPressed() {
    return this.__aiButtonPressed.get();
  }
  set aiButtonPressed(p0) {
    this.__aiButtonPressed.set(p0);
  }
  get hdsSnackBar() {
    return this.__hdsSnackBar.get();
  }
  set hdsSnackBar(p0) {
    this.__hdsSnackBar.set(p0);
  }
  get userCardFlowLightController() {
    return this.__userCardFlowLightController.get();
  }
  set userCardFlowLightController(p0) {
    this.__userCardFlowLightController.set(p0);
  }
  get introFlowLightController() {
    return this.__introFlowLightController.get();
  }
  set introFlowLightController(p0) {
    this.__introFlowLightController.set(p0);
  }
  get liveViewButtonPressed() {
    return this.__liveViewButtonPressed.get();
  }
  set liveViewButtonPressed(p0) {
    this.__liveViewButtonPressed.set(p0);
  }
  get flightPlanButtonPressed() {
    return this.__flightPlanButtonPressed.get();
  }
  set flightPlanButtonPressed(p0) {
    this.__flightPlanButtonPressed.set(p0);
  }
  get activitySignupButtonPressed() {
    return this.__activitySignupButtonPressed.get();
  }
  set activitySignupButtonPressed(p0) {
    this.__activitySignupButtonPressed.set(p0);
  }
  get routeSignupButtonPressed() {
    return this.__routeSignupButtonPressed.get();
  }
  set routeSignupButtonPressed(p0) {
    this.__routeSignupButtonPressed.set(p0);
  }
  get AirMapButtonPressed() {
    return this.__AirMapButtonPressed.get();
  }
  set AirMapButtonPressed(p0) {
    this.__AirMapButtonPressed.set(p0);
  }
  get showIndexBackgroundOptions() {
    return this.__showIndexBackgroundOptions.get();
  }
  set showIndexBackgroundOptions(p0) {
    this.__showIndexBackgroundOptions.set(p0);
  }
  get indexBackgroundOptionsVisible() {
    return this.__indexBackgroundOptionsVisible.get();
  }
  set indexBackgroundOptionsVisible(p0) {
    this.__indexBackgroundOptionsVisible.set(p0);
  }
  get selectedIndexBackground() {
    return this.__selectedIndexBackground.get();
  }
  set selectedIndexBackground(p0) {
    this.__selectedIndexBackground.set(p0);
  }
  get chartQueryButtonPressed() {
    return this.__chartQueryButtonPressed.get();
  }
  set chartQueryButtonPressed(p0) {
    this.__chartQueryButtonPressed.set(p0);
  }
  get customPageButtonPressed() {
    return this.__customPageButtonPressed.get();
  }
  set customPageButtonPressed(p0) {
    this.__customPageButtonPressed.set(p0);
  }
  get floatBallButtonPressed() {
    return this.__floatBallButtonPressed.get();
  }
  set floatBallButtonPressed(p0) {
    this.__floatBallButtonPressed.set(p0);
  }
  get weatherButtonPressed() {
    return this.__weatherButtonPressed.get();
  }
  set weatherButtonPressed(p0) {
    this.__weatherButtonPressed.set(p0);
  }
  get linkButtonPressed() {
    return this.__linkButtonPressed.get();
  }
  set linkButtonPressed(p0) {
    this.__linkButtonPressed.set(p0);
  }
  get prevButtonLightIntensity() {
    return this.__prevButtonLightIntensity.get();
  }
  set prevButtonLightIntensity(p0) {
    this.__prevButtonLightIntensity.set(p0);
  }
  get nextButtonLightIntensity() {
    return this.__nextButtonLightIntensity.get();
  }
  set nextButtonLightIntensity(p0) {
    this.__nextButtonLightIntensity.set(p0);
  }
  get startButtonLightIntensity() {
    return this.__startButtonLightIntensity.get();
  }
  set startButtonLightIntensity(p0) {
    this.__startButtonLightIntensity.set(p0);
  }
  get isAgentSupport() {
    return this.__isAgentSupport.get();
  }
  set isAgentSupport(p0) {
    this.__isAgentSupport.set(p0);
  }
  get homeMapWebMode() {
    return this.__homeMapWebMode.get();
  }
  set homeMapWebMode(p0) {
    this.__homeMapWebMode.set(p0);
  }
  get firAreas() {
    return this.__firAreas.get();
  }
  set firAreas(p0) {
    this.__firAreas.set(p0);
  }
  get firAreaPolygons() {
    return this.__firAreaPolygons.get();
  }
  set firAreaPolygons(p0) {
    this.__firAreaPolygons.set(p0);
  }
  get firAreaAnnotations() {
    return this.__firAreaAnnotations.get();
  }
  set firAreaAnnotations(p0) {
    this.__firAreaAnnotations.set(p0);
  }
  get huaweiAvatar() {
    return this.__huaweiAvatar.get();
  }
  set huaweiAvatar(p0) {
    this.__huaweiAvatar.set(p0);
  }
  get huaweiNickname() {
    return this.__huaweiNickname.get();
  }
  set huaweiNickname(p0) {
    this.__huaweiNickname.set(p0);
  }
  get isAvatarLoaded() {
    return this.__isAvatarLoaded.get();
  }
  set isAvatarLoaded(p0) {
    this.__isAvatarLoaded.set(p0);
  }
  get menus() {
    return this.__menus.get();
  }
  set menus(p0) {
    this.__menus.set(p0);
  }
  static getEntryName() {
    return "Index";
  }
  buildMenus(p0) {
    let v0, v1;
    let local_1_0 = this;
    v0 = {
      "value": null
    };
    v1 = [];
    v1[0] = {
      "content": {
        "icon": {
          "id": 16777219,
          "type": 20000,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "label": "更新内容",
        "type": IconStyleMode.LARGE,
        "action": function () {
          local_1_0.isUpdateContentSheetShow = true;
        }
      }
    };
    v1[1] = {
      "content": {
        "label": "背景",
        "icon": {
          "id": 125831323,
          "type": 40000,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "type": IconStyleMode.LARGE,
        "action": function () {
          local_1_0.showIndexBackgroundOptions = true;
          setTimeout(function () {
            local_1_0.indexBackgroundOptionsVisible = true;
          }, 10);
        }
      }
    };
    v1[2] = {
      "content": {
        "label": "用户信息",
        "icon": p0,
        "type": IconStyleMode.LARGE,
        "action": function () {
          router.pushUrl({
            "url": "pages/UserProfilePage"
          });
        }
      }
    };
    v0.value = v1;
    return v0;
  }
  updateUserAvatarInMenu() {
    let v0;
    if (!this.isAvatarLoaded) {
      return;
    }
    if (this.userAvatarUrl && this.userAvatarUrl.length > 0) {
      v0 = this.userAvatarUrl;
    } else {
      v0 = {
        "id": 16777351,
        "type": 20000,
        "params": null,
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      };
      ({
        "id": 16777351,
        "type": 20000,
        "params": null,
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      }).params = [];
    }
    this.menus = this.buildMenus(v0);
    return;
  }
  aboutToAppear() {
    let local_1_0 = this;
    local_1_0.loadIndexBackground();
    local_1_0.loadHomeMapMode();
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
        local_1_0.mapEventManager = local_1_0.mapController.getEventManager();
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
        local_1_0.mapEventManager.on("mapLoad", function () {
          console.info(local_1_0.TAG, "Map loaded successfully");
          local_1_0.updateFIRAreas();
        });
      } else {
        console.error(local_1_0.TAG, "Failed to initialize the map, code is：" + p0.code + ", message is " + p0.message + "");
      }
      return undefined;
    };
    GrayScaleDates.initRemoteData(getContext(local_1_0)).then(function () {
      console.log("[Index] 远程灰度数据初始化完成");
    }).catch(function (p0) {
      console.error("[Index] 远程灰度数据初始化失败:", p0);
    });
    local_1_0.loadFIRAreas();
    local_1_0.setStatusBarTransparentWithWhite();
    local_1_0.checkGrayscaleCondition();
    local_1_0.checkFirstLaunch();
    local_1_0.updateTime();
    local_1_0.checkAndShowPrivacyPolicy();
    setInterval(function () {
      return local_1_0.updateTime();
    }, 1000);
    local_1_0.fetchDataFromBackend();
    setInterval(function () {
      return local_1_0.fetchDataFromBackend();
    }, 10000);
    local_1_0.checkLoginStatusAndShowSnackBar();
    local_1_0.checkAgentSupport();
    local_1_0.checkLoginStatus();
  }
  loadFIRAreas() {
    let v0 = [];
    let v1 = {
      "coordinates": [[115.3547, 45.3881], [117.5167, 43.245], [118.0833, 42.25], [119.35, 39.9], [119.8667, 39.5], [120, 38.25], [119.55, 38.1167], [117.5, 37.485], [115.4, 36.6667], [114.5, 36.3167], [113.8097, 36.0667], [110.25, 34.5333], [110.3, 35.5333], [110.7333, 37.4667], [110.6, 38.3667], [109.6833, 38.7333], [108.5, 39.4333], [107.002, 40.3118], [105.9167, 40.7167], [105.2292, 41.7419], [115.3547, 45.3881]],
      "text": "北京飞行情报区 Beijing FIR"
    };
    v0[0] = v1;
    v1 = {
      "coordinates": [[105.5417, 23.1958], [105.8, 24.65], [107.65, 25.7], [109.3167, 26.5833], [109.3833, 28.7833], [109.4, 29.5167], [113.1183, 29.3833], [114.5667, 29.0333], [113.95, 26.7], [114.1167, 26.05], [114.8707, 25.7667], [115.4167, 25.0917], [115.4083, 24.6733], [116.7, 24.3667], [117.1833, 23.7], [117.5, 23.5], [117.5, 23], [115.6667, 22.4083], [114.5, 22.4083], [113.8667, 22.3583], [111.5, 19.5], [111.5, 20.5], [108.05, 20.5], [108.2139, 21.2139], [105.5417, 23.1958]],
      "text": "广州飞行情报区 Guangzhou FIR"
    };
    v0[1] = v1;
    v0[2] = {
      "coordinates": [[113.8667, 22.3583], [113.6989, 22.1594], [113.6662, 22.2294], [113.8306, 22.4094], [113.9156, 22.4456], [113.8667, 22.4083], [113.8667, 22.3583]],
      "text": "香港空中交通管制服务代理区 Hong Kong ATC Service Area"
    };
    v0[3] = {
      "coordinates": [[117.5, 23.6667], [117.5, 21], [114, 16.6667], [111.5, 19.5], [111.5, 21.4167], [117.5, 23.6667]],
      "text": "香港飞行情报区 Hong Kong FIR"
    };
    v1 = {
      "coordinates": [[81.6217, 30.4417], [84.053, 32.3011], [87.3833, 36.4167], [89.0167, 36.0333], [91.9167, 32.8667], [97, 32.1], [98.5833, 31.8167], [101.7, 32.9167], [103.8833, 33.5833], [105.8167, 32.45], [107.4, 32.2333], [109.5167, 31.8667], [109.4, 29.5167], [109.3833, 28.7833], [109.3167, 26.5833], [107.65, 25.7], [105.8, 24.65], [105.5417, 23.1958], [81.6217, 30.4417]],
      "text": "昆明飞行情报区 Kunming FIR"
    };
    v0[4] = v1;
    v1 = {
      "coordinates": [[105.2283, 41.7419], [105.9167, 40.7167], [107.002, 40.3118], [108.5, 39.4333], [109.6833, 38.7333], [110.6, 38.3667], [110.7333, 37.4667], [110.3, 35.5333], [110.25, 34.5333], [110.4833, 34.0833], [110.8667, 33.5333], [109.5167, 31.8667], [107.4, 32.2333], [105.8167, 32.45], [103.8833, 33.5833], [101.7, 32.9167], [98.5833, 31.8167], [97, 32.1], [91.9167, 32.8667], [89.0167, 36.0333], [87.3833, 36.4167], [90.2167, 38.35], [95.1333, 41.8], [96.3357, 42.9167], [105.2283, 41.7419]],
      "text": "兰州飞行情报区 Lanzhou FIR"
    };
    v0[5] = v1;
    v1 = {
      "coordinates": [[108.05, 20.5], [111.5, 20.5], [111.5, 19.5], [114, 16.6667], [114, 14.5], [112, 14.5], [107.6759, 18.3413], [107.1872, 19.2678], [107.9278, 19.9589], [108.05, 20.5]],
      "text": "三亚飞行情报区 Sanya FIR"
    };
    v0[6] = v1;
    v1 = {
      "coordinates": [[115.9333, 30.0833], [115.8133, 32.9083], [115.9083, 34.5167], [115.45, 35.2417], [115.4, 36.6667], [117.5, 37.485], [119.55, 38.1167], [120, 38.25], [123, 38.25], [124, 38], [124, 29], [121.4467, 26.4847], [120, 25], [117.5, 23], [117.5, 23.5], [117.1833, 23.7], [116.7, 24.3667], [115.4133, 24.673], [115.4167, 25.0917], [114.8707, 25.7667], [114.1167, 26.05], [113.95, 26.7], [114.5667, 29.0333], [115.9333, 30.0833]],
      "text": "上海飞行情报区 Shanghai FIR"
    };
    v0[7] = v1;
    v1 = {
      "coordinates": [[124.1683, 39.8281], [124, 38], [123, 38.25], [120, 38.25], [119.8667, 39.5], [119.35, 39.9], [118.0833, 42.25], [117.5167, 43.245], [115.3547, 45.3881], [124.1683, 39.8281]],
      "text": "沈阳飞行情报区 Shenyang FIR"
    };
    v0[8] = v1;
    v0[9] = {
      "coordinates": [[117.5, 21], [121.5, 21], [124, 23.5], [124, 29], [117.5, 29], [117.5, 21]],
      "text": "台北飞行情报区 Taipei FIR"
    };
    v0[10] = {
      "coordinates": [[96.3357, 42.9167], [95.1333, 41.8], [90.2167, 38.35], [87.3833, 36.4167], [84.053, 32.3011], [81.6217, 30.4417], [96.3357, 42.9167]],
      "text": "乌鲁木齐飞行情报区 Urumqi FIR"
    };
    v0[11] = {
      "coordinates": [[109.5167, 31.9], [110.8667, 33.5333], [110.4833, 34.0833], [110.25, 34.5333], [113.8097, 36.0667], [114.5, 36.3167], [115.4, 36.6667], [115.45, 35.2417], [115.9083, 34.5167], [115.8133, 32.9083], [115.9333, 30.0833], [114.5667, 29.0333], [113.1183, 29.3833], [109.4, 29.5167], [109.5167, 31.9]],
      "text": "武汉飞行情报区 Wuhan FIR"
    };
    this.firAreas = v0;
    this.updateFIRAreas();
  }
  updateFIRAreas() {
    let local_1_0 = this;
    if (!local_1_0.mapController) {
      console.warn(local_1_0.TAG, "Map controller is not ready");
      return;
    }
    local_1_0.firAreaPolygons.forEach(function (p0, p1) {
      p0.remove();
    });
    local_1_0.firAreaPolygons.clear();
    local_1_0.firAreaAnnotations.forEach(function (p0, p1) {
      p0.remove();
    });
    local_1_0.firAreaAnnotations.clear();
    local_1_0.firAreas.forEach(function (p0) {
      let acc;
      let local_2_0 = p0;
      acc = {
        "points": local_2_0.coordinates.map(function (p0) {
          return {
            "latitude": p0[1],
            "longitude": p0[0]
          };
        }),
        "clickable": false,
        "fillColor": 0,
        "geodesic": false,
        "strokeColor": 4282811060,
        "jointType": mapCommon.JointType.DEFAULT,
        "strokeWidth": 2,
        "visible": true,
        "zIndex": 5
      };
      if (local_1_0.mapController) {
        acc = local_1_0.mapController.addPolygon(acc);
        acc = acc.then(function (p0) {
          let acc;
          local_1_0.firAreaPolygons.set(local_2_0.text, p0);
          console.info(local_1_0.TAG, "Added FIR area: " + local_2_0.text + "");
          acc = {
            "position": local_1_0.calculatePolygonCenter(local_2_0.coordinates),
            "titles": [{
              "content": local_2_0.text,
              "color": 4278190080,
              "fontSize": 14,
              "strokeColor": 4294967295,
              "strokeWidth": 2
            }],
            "icon": "",
            "showIcon": false,
            "anchorU": 0.5,
            "anchorV": 0.5,
            "visible": true,
            "zIndex": 11
          };
          acc = local_1_0.mapController.addPointAnnotation(acc).then(function (p0) {
            local_1_0.firAreaAnnotations.set(local_2_0.text, p0);
            console.info(local_1_0.TAG, "Added annotation for FIR area: " + local_2_0.text + "");
          });
          acc.catch(function (p0) {
            console.error(local_1_0.TAG, "Failed to add annotation for " + local_2_0.text + ": " + p0.message + "");
          });
        });
        acc.catch(function (p0) {
          console.error(local_1_0.TAG, "Failed to add FIR area " + local_2_0.text + ": " + p0.message + "");
        });
      }
    });
    return;
  }
  calculatePolygonCenter(p0) {
    let v5;
    let v3 = 0;
    let v4 = 0;
    for (v5 = 0; v5 < p0.length; v5 += 1) {
      v3 += p0[v5][1];
      v4 += p0[v5][0];
    }
    return {
      "latitude": v3 / p0.length,
      "longitude": v4 / p0.length
    };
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
  async checkAgentSupport() {
    try {
      this.isAgentSupport = await this.aiAgentController.isAgentSupport(getContext(this), "agentproxy65481da1fa2293a8482d45");
    } catch (catchAcc) {
      hilog.error(1, "AgentExample", "err code: " + catchAcc.code + ", message: " + catchAcc.message + "");
    }
    return undefined;
  }
  aboutToDisappear() {
    if (this.aiAgentController !== null && this.aiAgentController !== undefined) {
      this.aiAgentController.off("agentDialogOpened");
    }
    if (this.aiAgentController !== null && this.aiAgentController !== undefined) {
      this.aiAgentController.off("agentDialogClosed");
    }
  }
  initAgentListeners() {
    if (this.aiAgentController !== null && this.aiAgentController !== undefined) {
      this.aiAgentController.on("agentDialogOpened", this.onAgentOpenedCallback);
    }
    if (this.aiAgentController !== null && this.aiAgentController !== undefined) {
      this.aiAgentController.on("agentDialogClosed", this.onAgentClosedCallback);
    }
  }
  onShow() {
    this.checkLoginStatus();
    this.checkLoginStatusAndShowSnackBar();
  }
  setStatusBarTransparentWithWhite() {
    try {
      getContext(this).windowStage.getMainWindowSync().setWindowSystemBarProperties({
        "statusBarColor": "#00000000",
        "statusBarContentColor": "#ffffffff",
        "navigationBarColor": "#00000000",
        "navigationBarContentColor": "#ffffffff"
      });
    } catch (catchAcc) {
      console.error("设置状态栏失败:", catchAcc);
    }
  }
  async createLiveViewDemo() {
    try {
      console.log("实况窗创建成功:", await this.liveController.startLiveView());
      promptAction.showToast({
        "message": "实况窗创建成功",
        "duration": 2000
      });
    } catch (catchAcc) {
      console.error("实况窗创建失败:", catchAcc);
      promptAction.showToast({
        "message": "实况窗创建失败: " + (catchAcc.message || "请检查实况窗开关是否开启"),
        "duration": 3000
      });
    }
    return undefined;
  }
  async checkGrayscaleCondition() {
    let v5, v6 /*GrayScaleDates*/;
    try {
      await GrayScaleDates.initRemoteData(getContext(this));
      v5 = new Date();
      v6 = "" + v5.getFullYear() + "-" + (v5.getMonth() + 1).toString().padStart(2, "0") + "-";
      v5 = v5.getDate().toString();
      v5 = v6 + v5.padStart.call(v5, 2, "0");
      if (GrayScaleDates.isGrayScaleDate(v5 + "")) {
        this.grayscaleValue = 1;
      }
    } catch (catchAcc) {
      console.error("检查灰度日期失败:", catchAcc);
    }
    return undefined;
  }
  handleButtonInteraction(p0, p1) {
    let local_1_2 = this;
    let local_1_0 = p1;
    let local_1_1 = function (p0) {
      switch (local_1_0) {
        case "checklist":
          local_1_2.checklistButtonPressed = p0;
          break;
        case "map":
          local_1_2.mapButtonPressed = p0;
          break;
        case "ai":
          local_1_2.aiButtonPressed = p0;
          break;
      }
    };
    switch (p0.type) {
      case TouchType.Down:
        Context.animateTo({
          "duration": 100,
          "curve": curves.springMotion(0.5, 0.6)
        }, function () {
          return local_1_1(true);
        });
        break;
      case TouchType.Up:
      case TouchType.Cancel:
        Context.animateTo({
          "duration": 150,
          "curve": curves.springMotion(0.5, 0.6)
        }, function () {
          return local_1_1(false);
        });
        break;
    }
  }
  async checkAndShowPrivacyPolicy() {
    let local_1_0 = this;
    try {
      if ((await (await preferences.getPreferences(getContext(local_1_0), "AppPreferences")).get("agreedState", 0)) !== 1) {
        setTimeout(function () {
          local_1_0.showPrivacyPolicy = true;
        }, 1000);
      }
    } catch (catchAcc) {
      console.error("检查隐私政策状态失败:", catchAcc);
    }
    return undefined;
  }
  async handleDisagreePrivacyPolicy() {
    try {
      getContext(this).terminateSelf();
    } catch (catchAcc) {
      console.error("退出应用失败:", catchAcc);
    }
    return undefined;
  }
  async handleAgreePrivacyPolicy() {
    let v0;
    try {
      v0 = await preferences.getPreferences(getContext(this), "AppPreferences");
      await v0.put("agreedState", 1);
      await v0.flush();
      this.showPrivacyPolicy = false;
    } catch (catchAcc) {
      console.error("保存隐私政策同意状态失败:", catchAcc);
    }
    return undefined;
  }
  async checkLoginStatusAndShowSnackBar() {
    let v0, v5, v6 /*preferences*/;
    let local_1_0 = this;
    try {
      v5 = await preferences.getPreferences(getContext(local_1_0), "AppPreferences");
      v6 = await v5.get("userLoggedIn", false);
      v0 = await v5.get("huaweiLoggedIn", false);
      if (!v6) {
        if (!v0) {
          setTimeout(function () {
            local_1_0.showLoginReminderHdsSnackBar();
          }, 1000);
        }
      }
    } catch (catchAcc) {
      console.error("检查登录状态失败:", catchAcc);
    }
    return undefined;
  }
  showLoginReminderHdsSnackBar() {
    let local_1_0 = this;
    local_1_0.hdsSnackBar.show({
      "icon": {
        "id": 125831250,
        "type": 40000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      }
    }, {
      "content": "登录LDP FLY ADS鸿蒙账号"
    }, {
      "operationType": SnackBarOperationType.TEXT_WITH_CLOSE,
      "content": "立即登录",
      "textButtonId": "loginButton",
      "onContentClick": function () {
        router.pushUrl({
          "url": "pages/AccountPage"
        });
        local_1_0.hdsSnackBar.dismiss();
      }
    }, {
      "duration": 10000,
      "backgroundBlurStyle": BlurStyle.BACKGROUND_ULTRA_THICK
    });
  }
  async logout() {
    let v0;
    try {
      v0 = await preferences.getPreferences(getContext(this), "AppPreferences");
      await v0.put("userLoggedIn", false);
      await v0.delete("userNickname");
      await v0.delete("userQQ");
      await v0.delete("userFlightTime");
      await v0.delete("userAtcTime");
      await v0.delete("userPermissions");
      await v0.put("huaweiLoggedIn", false);
      await v0.delete("huaweiAvatar");
      await v0.delete("huaweiNickname");
      await v0.flush();
      this.isUserLoggedIn = false;
      this.userNickname = "未登录";
      this.userAvatarUrl = "";
      this.huaweiAvatar = "";
      this.huaweiNickname = "";
      this.isAvatarLoaded = true;
      this.updateUserAvatarInMenu();
      console.log("User logged out successfully");
    } catch (catchAcc) {
      console.error("Failed to logout:", catchAcc);
    }
    return undefined;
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
  async checkLoginStatus() {
    let v0, v5;
    try {
      v5 = await preferences.getPreferences(getContext(this), "AppPreferences");
      if (await v5.get("huaweiLoggedIn", false)) {
        this.huaweiAvatar = await v5.get("huaweiAvatar", "");
        this.huaweiNickname = await v5.get("huaweiNickname", "");
        if (this.huaweiNickname) {
          this.isUserLoggedIn = true;
          this.userNickname = this.huaweiNickname;
          this.userAvatarUrl = this.huaweiAvatar;
        }
      } else if (await v5.get("userLoggedIn", false)) {
        this.isUserLoggedIn = true;
        this.userNickname = await v5.get("userNickname", "用户");
        v0 = await v5.get("userQQ", "");
        if (v0) {
          this.userAvatarUrl = "https://q1.qlogo.cn/g?b=qq&nk=" + v0 + "&s=640";
        } else {
          this.userAvatarUrl = "";
        }
      } else {
        this.isUserLoggedIn = false;
        this.userNickname = "未登录";
        this.userAvatarUrl = "";
      }
      this.isAvatarLoaded = true;
      this.updateUserAvatarInMenu();
    } catch (catchAcc) {
      console.error("检查登录状态失败:", catchAcc);
      this.isAvatarLoaded = true;
      this.updateUserAvatarInMenu();
    }
    return undefined;
  }
  openInBrowser(p0) {
    let acc = getContext(this).startAbility({
      "action": "ohos.want.action.viewData",
      "entities": ["entity.system.browsable"],
      "uri": p0,
      "parameters": {
        "ohos.ability.params.showDefaultPicker": true
      }
    }).then(function () {
      console.log("Start browsableAbility successfully.");
    });
    acc.catch(function (p0) {
      console.error("Failed to startAbility. Code: " + p0.code + ", message: " + p0.message + "");
      promptAction.showToast({
        "message": "打开浏览器失败，请确保设备已安装浏览器应用",
        "duration": 2000
      });
    });
  }
  async checkFirstLaunch() {
    let v0, v5, v6 /*preferences*/, v7;
    let local_1_0 = this;
    try {
      v5 = await preferences.getPreferences(getContext(local_1_0), "AppPreferences");
      v6 = await v5.get("isFirstLaunch", true);
      v7 = await v5.get("hasUserClickedStart", false);
      v0 = await v5.get("hasShownWelcomeDialog", false);
      if (v6) {
        local_1_0.showIntro = true;
        await v5.put("isFirstLaunch", false);
        await v5.flush();
      } else if (!v7) {
        local_1_0.showIntro = true;
        await v5.put("isFirstLaunch", false);
        await v5.flush();
      } else {
        local_1_0.showIntro = false;
        local_1_0.mainContentLoaded = true;
        if (!v0) {
          setTimeout(function () {
            local_1_0.showWelcomeDialog = true;
            local_1_0.mainContentLoaded = true;
          }, 500);
          await v5.put("hasShownWelcomeDialog", true);
          await v5.flush();
        }
      }
    } catch (catchAcc) {
      console.error("检查首次启动状态失败:", catchAcc);
      local_1_0.showIntro = false;
    }
    return undefined;
  }
  updateTime() {
    let v0 = new Date();
    let v1 = v0.toISOString().replace("T", " ").substring(0, 19);
    v0 = v0.toLocaleString("zh-CN", {
      "timeZone": "Asia/Shanghai"
    });
    v1 = "UTC: " + v1 + "\nCST: ";
    this.currentTime = v1 + v0 + "";
  }
  async fetchDataFromBackend() {
    let v0, v4;
    let v3 /*http*/ = http.createHttp();
    try {
      v0 = await v3.request("https://system.ldpfly.cn/map/get_online_data.php", {
        "method": http.RequestMethod.GET,
        "header": {
          "Content-Type": "application/json"
        }
      });
      if (v0.responseCode === 200) {
        v4 = JSON.parse(v0.result);
        console.log("后端返回数据:", v4);
        if (v4.status === "success") {
          this.updateUIWithBackendData(v4.data);
        } else {
          console.error("后端返回错误:", v4.message);
        }
      } else {
        console.error("HTTP 请求失败，状态码:", v0.responseCode);
      }
    } catch (catchAcc) {
      console.error("请求失败:", catchAcc);
      console.info("Fuck map and CORS");
    } finally {
      v3.destroy();
    }
  }
  updateUIWithBackendData(p0) {
    let v1;
    this.pilotCount = p0.filter(function (p0) {
      return p0.type === "PILOT";
    }).length;
    this.atcCount = p0.filter(function (p0) {
      return p0.type === "ATC";
    }).length;
    v1 = p0.filter(function (p0) {
      return p0.type === "ATC";
    });
    this.atcUser = v1.length > 0 ? v1[0] : null;
    this.checkUserStatus(new Map(p0.map(function (p0) {
      return [p0.cid, p0];
    })));
  }
  checkUserStatus(p0) {
    let local_1_1 = this;
    let local_1_0 = p0;
    local_1_0.forEach(function (p0, p1) {
      if (!local_1_1.previousOnlineUsers.has(p1)) {
        if (p0.type === "ATC") {
          local_1_1.showNotification("管制员: " + p0.realName + " 已上线，席位为: " + (p0.callsign || "未知") + "，频率: " + (p0.frequency || "未知") + "", "online");
        } else if (p0.type === "PILOT") {
          local_1_1.showNotification("机组: " + (p0.callsign || "未知") + " 已上线", "online");
          if (["7500", "7600", "7700"].includes(p0.squawk || "")) {
            local_1_1.showNotification("警告: 机组 " + (p0.callsign || "未知") + " 发出应急代码 " + p0.squawk + "", "offline");
          }
        }
      }
    });
    local_1_1.previousOnlineUsers.forEach(function (p0, p1) {
      if (!local_1_0.has(p1)) {
        if (p0.type === "ATC") {
          local_1_1.showNotification("管制员: " + p0.realName + " 已下线，席位为: " + (p0.callsign || "未知") + "", "offline");
        } else if (p0.type === "PILOT") {
          local_1_1.showNotification("机组: " + (p0.callsign || "未知") + " 已下线", "offline");
        }
      }
    });
    local_1_1.previousOnlineUsers = local_1_0;
  }
  showNotification(p0, p1) {
    console.info(p0);
  }
  PrivacyPolicyBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.padding(20);
      Column.width("100%");
      Column.height("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("隐私政策");
      Text.fontSize(20);
      Text.fontWeight(FontWeight.Bold);
      Text.margin({
        "bottom": 20
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Scroll.create();
      Scroll.layoutWeight(1);
      Scroll.width("100%");
    }, Scroll);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
      Column.padding({
        "bottom": 20
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_0.forEachUpdateFunction(p0, Constants.PRIVACY_DETAIL, function (p0) {
        let local_2_0 = p0;
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Text.create(local_2_0);
          Text.fontSize(14);
          Text.fontColor({
            "id": 16777275,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          });
          Text.textAlign(TextAlign.Start);
          Text.width("100%");
        }, Text);
        Text.pop();
      });
    }, ForEach);
    ForEach.pop();
    Column.pop();
    Scroll.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.height(50);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("不同意");
      Button.backgroundColor("#ff4d4d");
      Button.fontColor("#ffffff");
      Button.layoutWeight(1);
      Button.margin({
        "right": 10
      });
      Button.onClick(function () {
        local_1_0.handleDisagreePrivacyPolicy();
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("同意");
      Button.backgroundColor("#007AFF");
      Button.fontColor("#ffffff");
      Button.layoutWeight(1);
      Button.margin({
        "left": 10
      });
      Button.onClick(function () {
        local_1_0.handleAgreePrivacyPolicy();
      });
    }, Button);
    Button.pop();
    Row.pop();
    Column.pop();
  }
  privacyPolicyBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.backgroundColor(Color.White);
      Column.padding(20);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Scroll.create();
      Scroll.backgroundColor(Color.White);
    }, Scroll);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.padding({
        "id": 16777299,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_0.forEachUpdateFunction(p0, Constants.PRIVACY_DETAIL, function (p0) {
        let local_2_0 = p0;
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Text.create(local_2_0);
          Text.fontSize({
            "id": 16777280,
            "type": 10002,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          });
          Text.fontColor(Constants.FONT_COLOR[1]);
          Text.textAlign(TextAlign.Start);
          Text.width("100%");
        }, Text);
        Text.pop();
      });
    }, ForEach);
    ForEach.pop();
    Column.pop();
    Scroll.pop();
    Column.pop();
  }
  TabBarItem(p0, p1, p2, p3) {
    let local_1_3 = this;
    let local_1_1 = p0;
    let local_1_2 = p1;
    let local_1_0 = p2;
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 4
      });
      Column.width("100%");
      Column.height("100%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
      Column.onClick(function () {
        local_1_3.currentIndex = local_1_0;
        local_1_3.hdsTabsController.changeIndex(local_1_0);
      });
    }, Column);
    local_1_3.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0 === 3) {
        local_1_3.ifElseBranchUpdateFunction(0, function () {
          local_1_3.observeComponentCreation2(function (p0, p1) {
            Stack.create();
          }, Stack);
          local_1_3.observeComponentCreation2(function (p0, p1) {
            Text.create();
            globalThis.Context.animation({
              "duration": 200,
              "curve": curves.springMotion(0.4, 0.8)
            });
            Text.fontSize(24);
            Text.fontColor("#888888");
            Text.opacity(local_1_3.currentIndex !== local_1_0 ? 1 : 0);
            globalThis.Context.animation(null);
          }, Text);
          local_1_3.observeComponentCreation2(function (p0, p1) {
            SymbolSpan.create({
              "id": 125831375,
              "type": 40000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, SymbolSpan);
          Text.pop();
          local_1_3.observeComponentCreation2(function (p0, p1) {
            Text.create();
            globalThis.Context.animation({
              "duration": 200,
              "curve": curves.springMotion(0.4, 0.8)
            });
            Text.fontSize(24);
            Text.fontColor("#007AFF");
            Text.opacity(local_1_3.currentIndex === local_1_0 ? 1 : 0);
            globalThis.Context.animation(null);
          }, Text);
          local_1_3.observeComponentCreation2(function (p0, p1) {
            SymbolSpan.create({
              "id": 125831375,
              "type": 40000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, SymbolSpan);
          Text.pop();
          Stack.pop();
        });
      } else {
        local_1_3.ifElseBranchUpdateFunction(1, function () {
          local_1_3.observeComponentCreation2(function (p0, p1) {
            Stack.create();
          }, Stack);
          local_1_3.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_1);
            globalThis.Context.animation({
              "duration": 200,
              "curve": curves.springMotion(0.4, 0.8)
            });
            Text.fontSize(24);
            Text.fontColor("#888888");
            Text.opacity(local_1_3.currentIndex !== local_1_0 ? 1 : 0);
            globalThis.Context.animation(null);
          }, Text);
          Text.pop();
          local_1_3.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_1);
            globalThis.Context.animation({
              "duration": 200,
              "curve": curves.springMotion(0.4, 0.8)
            });
            Text.fontSize(24);
            Text.fontColor("#007AFF");
            Text.opacity(local_1_3.currentIndex === local_1_0 ? 1 : 0);
            globalThis.Context.animation(null);
          }, Text);
          Text.pop();
          Stack.pop();
        });
      }
    }, If);
    If.pop();
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Stack.create();
    }, Stack);
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_2);
      globalThis.Context.animation({
        "duration": 200,
        "curve": curves.springMotion(0.4, 0.8)
      });
      Text.fontSize(12);
      Text.fontColor("#888888");
      Text.opacity(local_1_3.currentIndex !== local_1_0 ? 1 : 0);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_3.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_2);
      globalThis.Context.animation({
        "duration": 200,
        "curve": curves.springMotion(0.4, 0.8)
      });
      Text.fontSize(12);
      Text.fontColor("#007AFF");
      Text.opacity(local_1_3.currentIndex === local_1_0 ? 1 : 0);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Stack.pop();
    Column.pop();
  }
  TabContentBuilder(p0, p1) {
    let local_1_1 = this;
    let local_1_0 = p0;
    local_1_1.observeComponentCreation2(function (p0, p1) {
      TabContent.create(function () {
        local_1_1.observeComponentCreation2(function (p0, p1) {
          Stack.create();
        }, Stack);
        local_1_1.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_1_0 === 0) {
            local_1_1.ifElseBranchUpdateFunction(0, function () {
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Stack.create();
                Stack.width("100%");
                Stack.height("100%");
              }, Stack);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                If.create();
                if (local_1_1.homeMapWebMode) {
                  local_1_1.ifElseBranchUpdateFunction(0, function () {
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Web.create({
                        "src": "https://map.ldpfly.cn/?harmony=2",
                        "controller": local_1_1.webviewController
                      });
                      Web.width("100%");
                      Web.height("100%");
                      Web.javaScriptAccess(true);
                      Web.domStorageAccess(true);
                    }, Web);
                  });
                } else {
                  local_1_1.ifElseBranchUpdateFunction(1, function () {
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      __Common__.create();
                      __Common__.width("100%");
                      __Common__.height("100%");
                    }, __Common__);
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      let v0 /*MapComponent*/;
                      if (p1) {
                        v0 = new MapComponent(local_1_1, {
                          "mapOptions": local_1_1.mapOptions,
                          "mapCallback": local_1_1.callback
                        }, undefined, p0, function () {}, {
                          "page": "entry/src/main/ets/pages/Index.ets",
                          "line": 1235,
                          "col": 15
                        });
                        ViewPU.create(v0);
                        v0.paramsGenerator_ = function () {
                          return {
                            "mapOptions": local_1_1.mapOptions,
                            "mapCallback": local_1_1.callback
                          };
                        };
                      } else {
                        local_1_1.updateStateVarsOfChildByElmtId(p0, {});
                      }
                    }, {
                      "name": "MapComponent"
                    });
                    __Common__.pop();
                  });
                }
              }, If);
              If.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                If.create();
                if (local_1_1.selectedFlight) {
                  local_1_1.ifElseBranchUpdateFunction(0, function () {
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Column.create();
                      Column.backgroundColor(local_0_0.cardBg);
                      Column.padding(8);
                      Column.borderRadius(10);
                      Column.width("75%");
                      Column.visibility(local_1_1.isInfoCardVisible ? Visibility.Visible : Visibility.Hidden);
                      Column.position({
                        "x": 10,
                        "y": 90
                      });
                    }, Column);
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Button.createWithLabel("关闭");
                      Button.onClick(function () {
                        local_1_1.isInfoCardVisible = false;
                        local_1_1.selectedFlight = null;
                      });
                      Button.fontSize(12);
                      Button.fontColor(local_0_0.textPrimary);
                      Button.backgroundColor(local_0_0.buttonDanger);
                      Button.width("100%");
                      Button.height(30);
                    }, Button);
                    Button.pop();
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Text.create("航班详情");
                      Text.fontSize(16);
                      Text.fontWeight(FontWeight.Bold);
                      Text.margin({
                        "bottom": 8
                      });
                    }, Text);
                    Text.pop();
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Text.create("航班号: " + local_1_1.selectedFlight.flightNumber + " / " + local_1_1.selectedFlight.icaoFlightNumber + "");
                      Text.fontSize(12);
                    }, Text);
                    Text.pop();
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Text.create("航空公司: " + local_1_1.selectedFlight.airlineName + "");
                      Text.fontSize(12);
                    }, Text);
                    Text.pop();
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Text.create("CID: " + local_1_1.selectedFlight.cid + "");
                      Text.fontSize(12);
                    }, Text);
                    Text.pop();
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Text.create("真实姓名: " + local_1_1.selectedFlight.realName + "");
                      Text.fontSize(12);
                    }, Text);
                    Text.pop();
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Text.create("速度: " + local_1_1.selectedFlight.speed + " kts");
                      Text.fontSize(12);
                    }, Text);
                    Text.pop();
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Text.create("高度: " + local_1_1.selectedFlight.altitude + " ft");
                      Text.fontSize(12);
                    }, Text);
                    Text.pop();
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Text.create("应答机代码: " + local_1_1.selectedFlight.squawk + "");
                      Text.fontSize(12);
                      Text.fontColor(local_1_1.selectedFlight.isEmergency ? local_0_0.highlightColor : local_0_0.textPrimary);
                    }, Text);
                    Text.pop();
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Text.create("机型: " + local_1_1.selectedFlight.aircraft + "");
                      Text.fontSize(12);
                    }, Text);
                    Text.pop();
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Text.create("起飞机场: " + local_1_1.selectedFlight.departure + "");
                      Text.fontSize(12);
                    }, Text);
                    Text.pop();
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Text.create("目的地机场: " + local_1_1.selectedFlight.destination + "");
                      Text.fontSize(12);
                    }, Text);
                    Text.pop();
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Text.create("航路: " + local_1_1.selectedFlight.route + "");
                      Text.fontSize(12);
                    }, Text);
                    Text.pop();
                    Column.pop();
                  });
                } else {
                  local_1_1.ifElseBranchUpdateFunction(1, function () {});
                }
              }, If);
              If.pop();
              Stack.pop();
            });
          } else {
            local_1_1.ifElseBranchUpdateFunction(1, function () {});
          }
        }, If);
        If.pop();
        local_1_1.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_1_0 === 1) {
            local_1_1.ifElseBranchUpdateFunction(0, function () {
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Column.create();
                Column.width("100%");
                Column.height("100%");
                Column.justifyContent(FlexAlign.Center);
                Column.alignItems(HorizontalAlign.Center);
              }, Column);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("全球机场气象查询");
                Text.fontSize(24);
                Text.fontWeight(FontWeight.Bold);
                Text.margin({
                  "top": 50
                });
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("点击下方按钮跳转到气象页面");
                Text.fontSize(16);
                Text.margin({
                  "top": 20
                });
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("全球气象查询");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/WeatherPage"
                  });
                });
                Button.backgroundColor("#007AFF");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.weatherButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.weatherButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.weatherButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.weatherButtonPressed ? 0.96 : 1,
                  "y": local_1_1.weatherButtonPressed ? 0.96 : 1
                });
                Button.margin({
                  "top": 30
                });
              }, Button);
              Button.pop();
              Column.pop();
            });
          } else {
            local_1_1.ifElseBranchUpdateFunction(1, function () {});
          }
        }, If);
        If.pop();
        local_1_1.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_1_0 === 2) {
            local_1_1.ifElseBranchUpdateFunction(0, function () {
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Column.create();
                Column.width("100%");
                Column.height("100%");
                Column.justifyContent(FlexAlign.Center);
                Column.alignItems(HorizontalAlign.Center);
              }, Column);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("飞行");
                Text.fontSize(24);
                Text.fontWeight(FontWeight.Bold);
                Text.margin({
                  "top": 50
                });
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("LDP FLY飞行工具");
                Text.fontSize(16);
                Text.margin({
                  "top": 20
                });
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("创建飞行计划");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/FlightPlanPage"
                  });
                });
                Button.backgroundColor("#007AFF");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.flightPlanButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.flightPlanButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.flightPlanButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.flightPlanButtonPressed ? 0.96 : 1,
                  "y": local_1_1.flightPlanButtonPressed ? 0.96 : 1
                });
                Button.margin({
                  "top": 20
                });
              }, Button);
              Button.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("连飞活动报名");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/activity"
                  });
                });
                Button.backgroundColor("#007AFF");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.activitySignupButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.activitySignupButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.activitySignupButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.activitySignupButtonPressed ? 0.96 : 1,
                  "y": local_1_1.activitySignupButtonPressed ? 0.96 : 1
                });
                Button.margin({
                  "top": 20
                });
              }, Button);
              Button.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("航路查询");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/Route"
                  });
                });
                Button.backgroundColor("#007AFF");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.routeSignupButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.routeSignupButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.routeSignupButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.routeSignupButtonPressed ? 0.96 : 1,
                  "y": local_1_1.routeSignupButtonPressed ? 0.96 : 1
                });
                Button.margin({
                  "top": 20
                });
              }, Button);
              Button.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("航空地图");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/AirMap"
                  });
                });
                Button.backgroundColor("#007AFF");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.AirMapButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.AirMapButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.AirMapButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.AirMapButtonPressed ? 0.96 : 1,
                  "y": local_1_1.AirMapButtonPressed ? 0.96 : 1
                });
                Button.margin({
                  "top": 20
                });
              }, Button);
              Button.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("航图查询");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/eaip"
                  });
                });
                Button.backgroundColor("#007AFF");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.chartQueryButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.chartQueryButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.chartQueryButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.chartQueryButtonPressed ? 0.96 : 1,
                  "y": local_1_1.chartQueryButtonPressed ? 0.96 : 1
                });
                Button.margin({
                  "top": 20
                });
              }, Button);
              Button.pop();
              Column.pop();
            });
          } else {
            local_1_1.ifElseBranchUpdateFunction(1, function () {});
          }
        }, If);
        If.pop();
        local_1_1.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_1_0 === 3) {
            local_1_1.ifElseBranchUpdateFunction(0, function () {
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Scroll.create();
                Scroll.width("100%");
                Scroll.height("100%");
                Scroll.scrollBar(BarState.Auto);
                Scroll.edgeEffect(EdgeEffect.Spring);
              }, Scroll);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Column.create({
                  "space": 16
                });
                Column.width("100%");
                Column.padding({
                  "left": 16,
                  "right": 16,
                  "top": 16,
                  "bottom": 100
                });
              }, Column);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("更多功能");
                Text.fontSize(24);
                Text.fontWeight(FontWeight.Bold);
                Text.margin({
                  "top": 50,
                  "bottom": 10
                });
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("下面是更多功能");
                Text.fontSize(16);
                Text.margin({
                  "bottom": 10
                });
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("打开检查单");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/CheckListPage"
                  });
                });
                Button.backgroundColor("#FF6B35");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.checklistButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.checklistButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.checklistButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.checklistButtonPressed ? 0.96 : 1,
                  "y": local_1_1.checklistButtonPressed ? 0.96 : 1
                });
              }, Button);
              Button.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("连飞地图");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/map"
                  });
                });
                Button.backgroundColor("#4A90E2");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.mapButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.mapButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.mapButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.mapButtonPressed ? 0.96 : 1,
                  "y": local_1_1.mapButtonPressed ? 0.96 : 1
                });
              }, Button);
              Button.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("飞行监控实况窗");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/LiveView"
                  });
                });
                Button.backgroundColor("#50C878");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.liveViewButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.liveViewButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.liveViewButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.liveViewButtonPressed ? 0.96 : 1,
                  "y": local_1_1.liveViewButtonPressed ? 0.96 : 1
                });
              }, Button);
              Button.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("闪控球设置");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/FloatBall"
                  });
                });
                Button.backgroundColor("#007AFF");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.floatBallButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.floatBallButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.floatBallButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.floatBallButtonPressed ? 0.96 : 1,
                  "y": local_1_1.floatBallButtonPressed ? 0.96 : 1
                });
              }, Button);
              Button.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("计算器");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/FlightDataCalculation"
                  });
                });
                Button.backgroundColor("#9370DB");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.customPageButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.customPageButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.customPageButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.customPageButtonPressed ? 0.96 : 1,
                  "y": local_1_1.customPageButtonPressed ? 0.96 : 1
                });
              }, Button);
              Button.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("打开LDP FLY飞行助手");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/ai"
                  });
                });
                Button.backgroundColor("#20B2AA");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.aiButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.aiButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.aiButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.aiButtonPressed ? 0.96 : 1,
                  "y": local_1_1.aiButtonPressed ? 0.96 : 1
                });
                Button.margin({
                  "top": 10
                });
              }, Button);
              Button.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v4 /*hdsEffect*/, v6;
                Button.createWithLabel("LDP FLY LINK");
                Button.onClick(function () {
                  router.pushUrl({
                    "url": "pages/LDP_FLY_LINK"
                  });
                });
                Button.backgroundColor("#007AFF");
                Button.fontColor("#ffffff");
                Button.borderRadius(20);
                Button.width("80%");
                Button.height(40);
                v4 = new hdsEffect.HdsEffectBuilder();
                v6 = {
                  "options": null,
                  "illuminatedType": null
                };
                v6.options = {
                  "color": Color.White,
                  "intensity": local_1_1.linkButtonPressed ? 2 : 0,
                  "height": 150
                };
                v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
                Button.visualEffect(v4.pointLight(v6).buildEffect());
                Button.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseOut
                      }, function () {
                        local_1_1.linkButtonPressed = true;
                      });
                      break;
                    case TouchType.Up:
                    case TouchType.Cancel:
                      local_1_1.getUIContext().animateTo({
                        "duration": 200,
                        "curve": Curve.EaseIn
                      }, function () {
                        local_1_1.linkButtonPressed = false;
                      });
                      break;
                  }
                });
                Button.scale({
                  "x": local_1_1.linkButtonPressed ? 0.96 : 1,
                  "y": local_1_1.linkButtonPressed ? 0.96 : 1
                });
                Button.margin({
                  "top": 10
                });
              }, Button);
              Button.pop();
              Column.pop();
              Scroll.pop();
            });
          } else {
            local_1_1.ifElseBranchUpdateFunction(1, function () {});
          }
        }, If);
        If.pop();
        local_1_1.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_1_0 === 4) {
            local_1_1.ifElseBranchUpdateFunction(0, function () {
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Column.create();
                Column.width("100%");
                Column.height("100%");
                Column.justifyContent(FlexAlign.Start);
                Column.alignItems(HorizontalAlign.Center);
              }, Column);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("用户设置");
                Text.fontSize(24);
                Text.fontWeight(FontWeight.Bold);
                Text.margin({
                  "top": 115,
                  "bottom": 20
                });
                Text.fontColor("#66c2c2");
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Column.create();
                Column.width("90%");
                Column.layoutWeight(1);
              }, Column);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Column.create();
                Column.backgroundColor("rgba(255, 255, 255, 0.4)");
                Column.backgroundBlurStyle(BlurStyle.Thin);
                Column.borderRadius(20);
                Column.margin({
                  "top": 10,
                  "bottom": 10
                });
                Column.width("100%");
                Column.shadow({
                  "radius": 20,
                  "color": "rgba(0, 0, 0, 0.12)",
                  "offsetX": 0,
                  "offsetY": 4
                });
                Column.onClick(function () {
                  if (!local_1_1.isUserLoggedIn) {
                    local_1_1.navigateToLogin();
                  } else {
                    router.pushUrl({
                      "url": "pages/UserProfilePage"
                    });
                  }
                });
              }, Column);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Row.create();
                Row.width("100%");
                Row.padding({
                  "left": 20,
                  "right": 20,
                  "top": 16,
                  "bottom": 16
                });
              }, Row);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                let v0;
                If.create();
                if (local_1_1.isUserLoggedIn && local_1_1.userAvatarUrl && (v0 = 0, local_1_1.userAvatarUrl.length > 0)) {
                  local_1_1.ifElseBranchUpdateFunction(v0, function () {
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Image.create(local_1_1.userAvatarUrl);
                      Image.width(56);
                      Image.height(56);
                      Image.borderRadius(28);
                      Image.margin({
                        "right": 16
                      });
                    }, Image);
                  });
                } else {
                  local_1_1.ifElseBranchUpdateFunction(1, function () {
                    local_1_1.observeComponentCreation2(function (p0, p1) {
                      Image.create({
                        "id": 16777351,
                        "type": 20000,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                      Image.width(56);
                      Image.height(56);
                      Image.borderRadius(28);
                      Image.margin({
                        "right": 16
                      });
                    }, Image);
                  });
                }
              }, If);
              If.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Column.create();
                Column.layoutWeight(1);
                Column.alignItems(HorizontalAlign.Start);
              }, Column);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create(local_1_1.userNickname);
                Text.fontSize(20);
                Text.fontColor("#1a1a1a");
                Text.fontWeight(FontWeight.Bold);
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create(local_1_1.isUserLoggedIn ? local_1_1.huaweiNickname ? "华为账号已登录" : "LDP FLY ADS 鸿蒙账号已登录" : "点击头像登录");
                Text.fontSize(13);
                Text.fontColor("#666666");
                Text.margin({
                  "top": 4
                });
              }, Text);
              Text.pop();
              Column.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("󰃙");
                Text.fontSize(28);
                Text.fontColor("#999999");
                Text.fontWeight(FontWeight.Lighter);
                Text.margin({
                  "left": 8
                });
              }, Text);
              Text.pop();
              Row.pop();
              Column.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Row.create();
                Row.width("100%");
                Row.padding({
                  "left": 20,
                  "right": 20,
                  "top": 15,
                  "bottom": 15
                });
                Row.backgroundColor("rgba(255, 255, 255, 0.4)");
                Row.backgroundBlurStyle(BlurStyle.Thin);
                Row.borderRadius(16);
                Row.margin({
                  "top": 10
                });
                Row.shadow({
                  "radius": 16,
                  "color": "rgba(0, 0, 0, 0.1)",
                  "offsetX": 0,
                  "offsetY": 3
                });
                Row.scale({
                  "x": local_1_1.systemInfoPressed ? 0.96 : 1,
                  "y": local_1_1.systemInfoPressed ? 0.96 : 1
                });
                Row.onTouch(function (p0) {
                  switch (p0.type) {
                    case TouchType.Down:
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.FastOutSlowIn
                      }, function () {
                        local_1_1.systemInfoPressed = true;
                      });
                      break;
                    case TouchType.Up:
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.FastOutSlowIn
                      }, function () {
                        local_1_1.systemInfoPressed = false;
                      });
                      router.pushUrl({
                        "url": "pages/SystemInfoPage"
                      });
                      break;
                    case TouchType.Cancel:
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.FastOutSlowIn
                      }, function () {
                        local_1_1.systemInfoPressed = false;
                      });
                      break;
                  }
                });
              }, Row);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("󰊖");
                Text.fontSize(20);
                Text.fontColor("#007AFF");
                Text.margin({
                  "right": 10
                });
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("系统信息");
                Text.fontSize(16);
                Text.fontColor("#1a1a1a");
                Text.layoutWeight(1);
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("󰃙");
                Text.fontSize(24);
                Text.fontColor("#999999");
                Text.fontWeight(FontWeight.Lighter);
              }, Text);
              Text.pop();
              Row.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Row.create();
                Row.width("100%");
                Row.padding({
                  "left": 20,
                  "right": 20,
                  "top": 15,
                  "bottom": 15
                });
                Row.backgroundColor("rgba(255, 255, 255, 0.4)");
                Row.backgroundBlurStyle(BlurStyle.Thin);
                Row.borderRadius(16);
                Row.margin({
                  "top": 10
                });
                Row.shadow({
                  "radius": 16,
                  "color": "rgba(0, 0, 0, 0.1)",
                  "offsetX": 0,
                  "offsetY": 3
                });
                Row.onClick(function () {
                  if (!local_1_1.isUserLoggedIn) {
                    local_1_1.navigateToLogin();
                  } else {
                    local_1_1.showVipSheet = true;
                  }
                });
                Row.bindSheet({
                  "value": local_1_1.showVipSheet,
                  "changeEvent": function (p0) {
                    local_1_1.showVipSheet = p0;
                  }
                }, {
                  "builder": function () {
                    local_1_1.VipSheetBuilder();
                  }
                }, {
                  "preferType": SheetType.CENTER,
                  "height": 620,
                  "dragBar": true,
                  "showClose": true,
                  "title": {
                    "title": "会员订阅"
                  },
                  "backgroundColor": Color.Transparent,
                  "systemMaterial": new uiMaterial.ImmersiveMaterial({
                    "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
                  })
                });
              }, Row);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("💎");
                Text.fontSize(20);
                Text.fontColor("#B8860B");
                Text.margin({
                  "right": 10
                });
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("会员订阅");
                Text.fontSize(16);
                Text.fontColor("#1a1a1a");
                Text.layoutWeight(1);
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create(">");
                Text.fontSize(24);
                Text.fontColor("#999999");
                Text.fontWeight(FontWeight.Lighter);
              }, Text);
              Text.pop();
              Row.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Row.create();
                Row.width("100%");
                Row.padding({
                  "left": 20,
                  "right": 20,
                  "top": 15,
                  "bottom": 15
                });
                Row.backgroundColor("rgba(255, 255, 255, 0.4)");
                Row.backgroundBlurStyle(BlurStyle.Thin);
                Row.borderRadius(16);
                Row.margin({
                  "top": 10
                });
                Row.shadow({
                  "radius": 16,
                  "color": "rgba(0, 0, 0, 0.1)",
                  "offsetX": 0,
                  "offsetY": 3
                });
                Row.scale({
                  "x": local_1_1.clearDataPressed ? 0.96 : 1,
                  "y": local_1_1.clearDataPressed ? 0.96 : 1
                });
                Row.onTouch(function (p0) {
                  let acc;
                  switch (p0.type) {
                    case TouchType.Down:
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.FastOutSlowIn
                      }, function () {
                        local_1_1.clearDataPressed = true;
                      });
                      break;
                    case TouchType.Up:
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.FastOutSlowIn
                      }, function () {
                        local_1_1.clearDataPressed = false;
                      });
                      acc = {
                        "title": "确认清空数据",
                        "message": "此操作将恢复至出厂设置并清空以下数据：\n1.您在 LDP FLY EFB 的应用数据\n2.您的个性化设置\n3.气象查询历史记录\n4.飞行计划历史记录\n确定要继续吗？",
                        "autoCancel": true,
                        "alignment": DialogAlignment.Center,
                        "offset": {
                          "dx": 0,
                          "dy": -20
                        },
                        "buttonDirection": DialogButtonDirection.HORIZONTAL,
                        "buttons": null,
                        "systemMaterial": null,
                        "cancel": null,
                        "onWillDismiss": null
                      };
                      acc.buttons = [{
                        "value": "取消",
                        "action": function () {
                          console.log("取消清空数据");
                        }
                      }, {
                        "value": "确定",
                        "action": function () {
                          local_1_1.clearAllData();
                        }
                      }];
                      acc.systemMaterial = new uiMaterial.ImmersiveMaterial({
                        "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
                      });
                      acc.cancel = function () {
                        console.log("关闭清空数据确认弹窗");
                      };
                      acc.onWillDismiss = function (p0) {
                        if (p0.reason === DismissReason.PRESS_BACK) {
                          p0.dismiss();
                        }
                        if (p0.reason === DismissReason.TOUCH_OUTSIDE) {
                          p0.dismiss();
                        }
                      };
                      AlertDialog.show(acc);
                      break;
                    case TouchType.Cancel:
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.FastOutSlowIn
                      }, function () {
                        local_1_1.clearDataPressed = false;
                      });
                      break;
                  }
                });
              }, Row);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("󰀖");
                Text.fontSize(20);
                Text.fontColor("#FF3B30");
                Text.margin({
                  "right": 10
                });
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("清空所有数据（谨慎使用）");
                Text.fontSize(16);
                Text.fontColor("#1a1a1a");
                Text.layoutWeight(1);
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("󰃙");
                Text.fontSize(24);
                Text.fontColor("#999999");
                Text.fontWeight(FontWeight.Lighter);
              }, Text);
              Text.pop();
              Row.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Row.create();
                Row.width("100%");
                Row.padding({
                  "left": 20,
                  "right": 20,
                  "top": 15,
                  "bottom": 15
                });
                Row.backgroundColor("rgba(255, 255, 255, 0.4)");
                Row.backgroundBlurStyle(BlurStyle.Thin);
                Row.borderRadius(16);
                Row.margin({
                  "top": 10
                });
                Row.shadow({
                  "radius": 16,
                  "color": "rgba(0, 0, 0, 0.1)",
                  "offsetX": 0,
                  "offsetY": 3
                });
                Row.scale({
                  "x": local_1_1.resetIntroPressed ? 0.96 : 1,
                  "y": local_1_1.resetIntroPressed ? 0.96 : 1
                });
                Row.onTouch(function (p0) {
                  let acc;
                  switch (p0.type) {
                    case TouchType.Down:
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.FastOutSlowIn
                      }, function () {
                        local_1_1.resetIntroPressed = true;
                      });
                      break;
                    case TouchType.Up:
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.FastOutSlowIn
                      }, function () {
                        local_1_1.resetIntroPressed = false;
                      });
                      acc = {
                        "title": "重新显示应用介绍",
                        "message": "此操作将在下次启动应用时重新显示应用介绍页面和隐私政策页面，不会清空任何数据。确定要继续吗？",
                        "autoCancel": true,
                        "alignment": DialogAlignment.Center,
                        "offset": {
                          "dx": 0,
                          "dy": -20
                        },
                        "buttonDirection": DialogButtonDirection.HORIZONTAL,
                        "buttons": null,
                        "systemMaterial": null,
                        "cancel": null,
                        "onWillDismiss": null
                      };
                      acc.buttons = [{
                        "value": "取消",
                        "action": function () {
                          console.log("取消重新显示介绍");
                        }
                      }, {
                        "value": "确定",
                        "action": function () {
                          local_1_1.resetIntroFlag();
                        }
                      }];
                      acc.systemMaterial = new uiMaterial.ImmersiveMaterial({
                        "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
                      });
                      acc.cancel = function () {
                        console.log("关闭重新显示介绍确认弹窗");
                      };
                      acc.onWillDismiss = function (p0) {
                        if (p0.reason === DismissReason.PRESS_BACK) {
                          p0.dismiss();
                        }
                        if (p0.reason === DismissReason.TOUCH_OUTSIDE) {
                          p0.dismiss();
                        }
                      };
                      AlertDialog.show(acc);
                      break;
                    case TouchType.Cancel:
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.FastOutSlowIn
                      }, function () {
                        local_1_1.resetIntroPressed = false;
                      });
                      break;
                  }
                });
              }, Row);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("󰀊");
                Text.fontSize(20);
                Text.fontColor("#34C759");
                Text.margin({
                  "right": 10
                });
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("重新显示应用介绍");
                Text.fontSize(16);
                Text.fontColor("#1a1a1a");
                Text.layoutWeight(1);
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("󰃙");
                Text.fontSize(24);
                Text.fontColor("#999999");
                Text.fontWeight(FontWeight.Lighter);
              }, Text);
              Text.pop();
              Row.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Row.create();
                Row.width("100%");
                Row.padding({
                  "left": 20,
                  "right": 20,
                  "top": 15,
                  "bottom": 15
                });
                Row.backgroundColor("rgba(255, 255, 255, 0.4)");
                Row.backgroundBlurStyle(BlurStyle.Thin);
                Row.borderRadius(16);
                Row.margin({
                  "top": 10
                });
                Row.shadow({
                  "radius": 16,
                  "color": "rgba(0, 0, 0, 0.1)",
                  "offsetX": 0,
                  "offsetY": 3
                });
                Row.onClick(function () {
                  local_1_1.isSheetShow = true;
                });
                Row.bindSheet({
                  "value": local_1_1.isSheetShow,
                  "changeEvent": function (p0) {
                    local_1_1.isSheetShow = p0;
                  }
                }, {
                  "builder": function () {
                    local_1_1.InstructionBuilder();
                  }
                }, {
                  "preferType": SheetType.CENTER,
                  "detents": [SheetSize.MEDIUM, SheetSize.LARGE],
                  "dragBar": true,
                  "showClose": true,
                  "title": {
                    "title": "使用说明",
                    "subtitle": "应用功能介绍"
                  },
                  "backgroundColor": Color.Transparent,
                  "systemMaterial": new uiMaterial.ImmersiveMaterial({
                    "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
                  })
                });
              }, Row);
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("󰋽");
                Text.fontSize(20);
                Text.fontColor("#007AFF");
                Text.margin({
                  "right": 10
                });
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("使用说明");
                Text.fontSize(16);
                Text.fontColor("#1a1a1a");
                Text.layoutWeight(1);
              }, Text);
              Text.pop();
              local_1_1.observeComponentCreation2(function (p0, p1) {
                Text.create("󰃙");
                Text.fontSize(24);
                Text.fontColor("#999999");
                Text.fontWeight(FontWeight.Lighter);
              }, Text);
              Text.pop();
              Row.pop();
              Column.pop();
              Column.pop();
            });
          } else {
            local_1_1.ifElseBranchUpdateFunction(1, function () {});
          }
        }, If);
        If.pop();
        Stack.pop();
      });
      TabContent.tabBar({
        "builder": function () {
          let v7 = local_1_0 === 0 ? "󰇂" : local_1_0 === 1 ? "󰊔" : local_1_0 === 2 ? "󰗱" : local_1_0 === 3 ? "" : "󰗳";
          local_1_1.TabBarItem(v7, local_1_0 === 0 ? "地图" : local_1_0 === 1 ? "气象" : local_1_0 === 2 ? "飞行" : local_1_0 === 3 ? "更多" : "我的", local_1_0);
        }
      });
    }, TabContent);
    TabContent.pop();
  }
  VipSheetBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*VipSheetContent*/;
      if (p1) {
        v0 = new VipSheetContent(local_1_0, {}, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/Index.ets",
          "line": 2454,
          "col": 5
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {};
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {});
      }
    }, {
      "name": "VipSheetContent"
    });
  }
  async clearAllData() {
    let local_1_0;
    let local_1_1 = this;
    try {
      local_1_0 = getContext(local_1_1);
      promptAction.showToast({
        "message": "正在清空数据...",
        "duration": 1000
      });
      setTimeout(async function () {
        let v0, v9, v15, v16, v17, v18, v20;
        let v5 = ["AppPreferences", "FlightPlan", "CheckList", "WeatherData"][Symbol.iterator]();
        let v7 = v5.next;
        let v8 = false;
        try {
          while (true) {
            v9 = v7.call(v5);
            if (v9.done) break;
            v9 = v9.value;
            try {
              v20 = await preferences.getPreferences(local_1_0, v9);
              if (v20) {
                throw v20;
              }
              v0 = await v20.clear();
              if (v0) {
                throw v0;
              }
              v0 = await v20.flush();
              if (v0) {
                throw v0;
              }
              v15 = v8;
              v16 = v7;
              v17 = v5;
              v18 = v9;
              console.log("已清空 " + v9 + " 数据");
            } catch (catchAcc) {
              console.warn("清空 " + v18 + " 数据失败:", catchAcc);
              v8 = v15;
              v7 = v16;
              v5 = v17;
              continue;
            }
          }
          local_1_1.resetAllStates();
          promptAction.showToast({
            "message": "数据清空完成，正在重启应用...",
            "duration": 2000
          });
          setTimeout(function () {
            local_1_1.performRestart();
          }, 2000);
        } catch (catchAcc) {
          // asm 1577-1648: handler reached only by exception
          console.error("清空数据过程出错:", catchAcc);
          local_1_1.showErrorMessage("清空数据失败");
        }
        return undefined;
      }, 1000);
    } catch (catchAcc) {
      console.error("初始化清空过程失败:", catchAcc);
      local_1_1.showErrorMessage("初始化失败");
    }
    return undefined;
  }
  resetAllStates() {
    this.pilotCount = 0;
    this.atcCount = 0;
    this.previousOnlineUsers.clear();
    this.selectedFlight = null;
    this.atcUser = null;
    this.currentIndex = 0;
    this.mapLoadingProgress = 0;
    this.isMapLoading = true;
    this.isInfoCardVisible = false;
    this.showIntro = false;
    this.introPageIndex = 0;
  }
  performRestart() {
    let local_1_0 = this;
    try {
      router.clear();
      router.replaceUrl({
        "url": "pages/Index"
      });
      local_1_0.showIntro = true;
      setTimeout(function () {
        local_1_0.showIntro = false;
      }, 100);
    } catch (catchAcc) {
      console.error("重启应用失败:", catchAcc);
      local_1_0.showErrorMessage("重启失败，请手动重启应用");
    }
  }
  showErrorMessage(p0) {
    promptAction.showToast({
      "message": p0,
      "duration": 3000
    });
  }
  async resetIntroFlag() {
    let v0;
    try {
      v0 = await preferences.getPreferences(getContext(this), "AppPreferences");
      await v0.put("hasUserClickedStart", false);
      await v0.put("isFirstLaunch", true);
      await v0.put("agreedState", 0);
      await v0.put("hasVisitedFlightPlanPage", false);
      await v0.flush();
      promptAction.showToast({
        "message": "设置已保存，下次启动将显示应用介绍和隐私政策",
        "duration": 2000
      });
    } catch (catchAcc) {
      console.error("重置介绍标记失败:", catchAcc);
      promptAction.showToast({
        "message": "设置失败: " + (catchAcc.message || "未知错误"),
        "duration": 2000
      });
    }
    return undefined;
  }
  IntroPage(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Stack.create();
      Stack.width("100%");
      Stack.height("100%");
      Stack.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
    }, Stack);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.backgroundColor({
        "id": 16777257,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
      v2 = new hdsEffect.HdsEffectBuilder().shaderEffect({
        "effectType": hdsEffect.EffectType.UV_BACKGROUND_FLOW_LIGHT,
        "animation": {
          "duration": 4000,
          "iterations": -1,
          "autoPlay": true
        },
        "controller": local_1_0.introFlowLightController
      }).buildEffect();
      Column.visualEffect(v2);
    }, Column);
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.onAppear(function () {
        local_1_0.introAnimationTriggered = false;
        setTimeout(function () {
          local_1_0.introAnimationTriggered = true;
        }, 50);
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      switch (local_1_0.introPageIndex) {
        case 0:
          local_1_0.ifElseBranchUpdateFunction(0, function () {
            local_1_0.WelcomePage.bind(local_1_0)();
          });
          break;
        case 1:
          local_1_0.ifElseBranchUpdateFunction(1, function () {
            local_1_0.FeaturePage1.bind(local_1_0)();
          });
          break;
        case 2:
          local_1_0.ifElseBranchUpdateFunction(2, function () {
            local_1_0.FeaturePage2.bind(local_1_0)();
          });
          break;
        case 3:
          local_1_0.ifElseBranchUpdateFunction(3, function () {
            local_1_0.FeaturePage3.bind(local_1_0)();
          });
          break;
        case 4:
          local_1_0.ifElseBranchUpdateFunction(4, function () {
            local_1_0.FeaturePage4.bind(local_1_0)();
          });
          break;
        case 5:
          local_1_0.ifElseBranchUpdateFunction(5, function () {
            local_1_0.FeaturePage5.bind(local_1_0)();
          });
          break;
        case 6:
          local_1_0.ifElseBranchUpdateFunction(6, function () {
            local_1_0.FeaturePage6.bind(local_1_0)();
          });
          break;
        default:
          local_1_0.ifElseBranchUpdateFunction(7, function () {
            local_1_0.FeaturePage7.bind(local_1_0)();
          });
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.Ease
      });
      Row.width("100%");
      Row.padding(20);
      Row.translate({
        "y": -20
      });
      globalThis.Context.animation(null);
      Row.justifyContent(FlexAlign.Start);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_0.forEachUpdateFunction(p0, [0, 1, 2, 3, 4, 5, 6, 7], function (p0) {
        let local_2_0 = p0;
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Circle.create();
          globalThis.Context.animation({
            "duration": 300,
            "curve": Curve.Ease
          });
          Circle.width(8);
          Circle.height(8);
          Circle.fill(local_1_0.introPageIndex === local_2_0 ? {
            "id": 16777270,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          } : {
            "id": 16777276,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          });
          Circle.margin({
            "left": 4,
            "right": 4
          });
          globalThis.Context.animation(null);
        }, Circle);
      });
    }, ForEach);
    ForEach.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Blank.create();
    }, Blank);
    Blank.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.introPageIndex > 0) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v3 /*hdsEffect*/, v6;
            Button.createWithLabel("上一页");
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.FastOutSlowIn
            });
            Button.fontSize(14);
            Button.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.backgroundColor(Color.Transparent);
            Button.backgroundBlurStyle(BlurStyle.Thin);
            Button.borderWidth(1);
            Button.borderColor("#59FFFFFF");
            Button.borderRadius(20);
            Button.width(80);
            Button.height(40);
            Button.onClick(function () {
              local_1_0.handlePageNavigation(-1);
            });
            Button.margin({
              "right": 10
            });
            globalThis.Context.animation(null);
            Button.scale({
              "x": local_1_0.prevButtonHovered ? 1.05 : 1,
              "y": local_1_0.prevButtonHovered ? 1.05 : 1
            });
            Button.onHover(function (p0) {
              local_1_0.prevButtonHovered = p0;
            });
            Button.onTouch(function (p0) {
              switch (p0.type) {
                case TouchType.Down:
                  Context.animateTo({
                    "duration": 100,
                    "curve": Curve.FastOutSlowIn
                  }, function () {
                    local_1_0.prevButtonHovered = true;
                  });
                  break;
                case TouchType.Up:
                case TouchType.Cancel:
                  Context.animateTo({
                    "duration": 100,
                    "curve": Curve.FastOutSlowIn
                  }, function () {
                    local_1_0.prevButtonHovered = false;
                  });
                  break;
              }
            });
            v3 = new hdsEffect.HdsEffectBuilder();
            v6 = {
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": null
            };
            v6.options = {
              "color": Color.White,
              "intensity": local_1_0.prevButtonHovered ? 3 : 0,
              "height": 80
            };
            Button.visualEffect(v3.pointLight(v6).buildEffect());
          }, Button);
          Button.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.introPageIndex < 7) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v3 /*hdsEffect*/, v6;
            Button.createWithLabel("下一页");
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.FastOutSlowIn
            });
            Button.fontSize(14);
            Button.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.backgroundColor(Color.Transparent);
            Button.backgroundBlurStyle(BlurStyle.Thin);
            Button.borderRadius(20);
            Button.width(80);
            Button.height(40);
            Button.onClick(function () {
              local_1_0.handlePageNavigation(1);
            });
            globalThis.Context.animation(null);
            Button.scale({
              "x": local_1_0.nextButtonHovered ? 1.05 : 1,
              "y": local_1_0.nextButtonHovered ? 1.05 : 1
            });
            Button.onHover(function (p0) {
              local_1_0.nextButtonHovered = p0;
            });
            Button.onTouch(function (p0) {
              switch (p0.type) {
                case TouchType.Down:
                  Context.animateTo({
                    "duration": 100,
                    "curve": Curve.FastOutSlowIn
                  }, function () {
                    local_1_0.nextButtonHovered = true;
                  });
                  break;
                case TouchType.Up:
                case TouchType.Cancel:
                  Context.animateTo({
                    "duration": 100,
                    "curve": Curve.FastOutSlowIn
                  }, function () {
                    local_1_0.nextButtonHovered = false;
                  });
                  break;
              }
            });
            v3 = new hdsEffect.HdsEffectBuilder();
            v6 = {
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": null
            };
            v6.options = {
              "color": Color.White,
              "intensity": local_1_0.nextButtonHovered ? 3 : 0,
              "height": 80
            };
            Button.visualEffect(v3.pointLight(v6).buildEffect());
          }, Button);
          Button.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v3 /*hdsEffect*/, v6;
            Button.createWithLabel("启动！");
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.FastOutSlowIn
            });
            Button.fontSize(14);
            Button.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.backgroundColor(Color.Transparent);
            Button.backgroundBlurStyle(BlurStyle.Thin);
            Button.borderRadius(20);
            Button.width(80);
            Button.height(40);
            Button.onClick(function () {
              local_1_0.handleStartButtonClick();
            });
            globalThis.Context.animation(null);
            Button.scale({
              "x": local_1_0.startButtonHovered ? 1.05 : 1,
              "y": local_1_0.startButtonHovered ? 1.05 : 1
            });
            Button.onHover(function (p0) {
              local_1_0.startButtonHovered = p0;
            });
            Button.onTouch(function (p0) {
              switch (p0.type) {
                case TouchType.Down:
                  Context.animateTo({
                    "duration": 100,
                    "curve": Curve.FastOutSlowIn
                  }, function () {
                    local_1_0.startButtonHovered = true;
                  });
                  break;
                case TouchType.Up:
                case TouchType.Cancel:
                  Context.animateTo({
                    "duration": 100,
                    "curve": Curve.FastOutSlowIn
                  }, function () {
                    local_1_0.startButtonHovered = false;
                  });
                  break;
              }
            });
            v3 = new hdsEffect.HdsEffectBuilder();
            v6 = {
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": null
            };
            v6.options = {
              "color": Color.White,
              "intensity": local_1_0.startButtonHovered ? 3 : 0,
              "height": 100
            };
            Button.visualEffect(v3.pointLight(v6).buildEffect());
          }, Button);
          Button.pop();
        });
      }
    }, If);
    If.pop();
    Row.pop();
    Column.pop();
    Stack.pop();
  }
  navigateToLogin() {
    router.pushUrl({
      "url": "pages/AccountPage"
    });
  }
  introAnimActive(p0) {
    return this.introPageIndex !== p0 || this.introAnimationTriggered;
  }
  handlePageNavigation(p0) {
    let local_1_1 = this;
    let local_1_0 = p0;
    if (local_1_1.pageTransitioning) {
      return;
    }
    local_1_1.pageTransitioning = true;
    local_1_1.introAnimationTriggered = false;
    setTimeout(function () {
      local_1_1.introPageIndex = local_1_1.introPageIndex + local_1_0;
      setTimeout(function () {
        local_1_1.introAnimationTriggered = true;
        setTimeout(function () {
          local_1_1.pageTransitioning = false;
        }, 50);
      }, 25);
    }, 75);
    return;
  }
  WelcomePage(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 30
      });
      globalThis.Context.animation({
        "duration": 400,
        "curve": Curve.Ease
      });
      Column.width("100%");
      Column.height("95%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
      Column.opacity(local_1_0.pageTransitioning ? 0 : 1);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v1;
      Image.create({
        "id": 16777362,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 50
      });
      Image.width(150);
      Image.height(150);
      Image.borderRadius(20);
      Image.shadow({
        "radius": 10,
        "color": {
          "id": 16777276,
          "type": 10001,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "offsetX": 0,
        "offsetY": 5
      });
      Image.scale({
        "x": local_1_0.introAnimActive(0) ? 1 : 0.7,
        "y": local_1_0.introAnimActive(0) ? 1 : 0.7
      });
      v1 = local_1_0.introAnimActive(0) ? 1 : 0;
      Image.opacity(v1);
      globalThis.Context.animation(null);
    }, Image);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v1;
      Text.create("「LDP FLY EFB」");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 200
      });
      Text.fontSize(32);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(0) ? 1 : 0.7,
        "y": local_1_0.introAnimActive(0) ? 1 : 0.7
      });
      v1 = local_1_0.introAnimActive(0) ? 1 : 0;
      Text.opacity(v1);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v1;
      Text.create("专为 HarmonyOS 5及以上 设计的模拟飞行电子飞行包应用\n享受HarmonyOS 5及以上给您带来极致的体验\n「更流畅，更智能，更安全」");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 350
      });
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.width("80%");
      Text.scale({
        "x": local_1_0.introAnimActive(0) ? 1 : 0.8,
        "y": local_1_0.introAnimActive(0) ? 1 : 0.8
      });
      v1 = local_1_0.introAnimActive(0) ? 1 : 0;
      Text.opacity(v1);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Column.pop();
  }
  FeaturePage1(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 30
      });
      globalThis.Context.animation({
        "duration": 400,
        "curve": Curve.Ease
      });
      Column.width("100%");
      Column.height("95%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
      Column.opacity(local_1_0.pageTransitioning ? 0 : 1);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v1;
      Text.create("󰇀");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 50
      });
      Text.fontSize(80);
      Text.fontColor({
        "id": 16777270,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(1) ? 1 : 0.4,
        "y": local_1_0.introAnimActive(1) ? 1 : 0.4
      });
      v1 = local_1_0.introAnimActive(1) ? 1 : 0;
      Text.opacity(v1);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v1;
      Text.create("飞行数据，尽在掌握");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 200
      });
      Text.fontSize(24);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(1) ? 1 : 0.7,
        "y": local_1_0.introAnimActive(1) ? 1 : 0.7
      });
      v1 = local_1_0.introAnimActive(1) ? 1 : 0;
      Text.opacity(v1);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v1;
      Text.create("实时获取在线飞行和管制数据，监控航班状态");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 350
      });
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.width("80%");
      Text.scale({
        "x": local_1_0.introAnimActive(1) ? 1 : 0.8,
        "y": local_1_0.introAnimActive(1) ? 1 : 0.8
      });
      v1 = local_1_0.introAnimActive(1) ? 1 : 0;
      Text.opacity(v1);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Column.pop();
  }
  FeaturePage2(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 30
      });
      globalThis.Context.animation({
        "duration": 400,
        "curve": Curve.Ease
      });
      Column.width("100%");
      Column.height("95%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
      Column.opacity(local_1_0.pageTransitioning ? 0 : 1);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("󰊔");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 50
      });
      Text.fontSize(80);
      Text.fontColor({
        "id": 16777270,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(2) ? 1 : 0.4,
        "y": local_1_0.introAnimActive(2) ? 1 : 0.4
      });
      v2 = local_1_0.introAnimActive(2) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("实时气象，风雨可知");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 200
      });
      Text.fontSize(24);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(2) ? 1 : 0.7,
        "y": local_1_0.introAnimActive(2) ? 1 : 0.7
      });
      v2 = local_1_0.introAnimActive(2) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("全球机场气象查询，获取最新的天气信息");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 350
      });
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.width("80%");
      Text.scale({
        "x": local_1_0.introAnimActive(2) ? 1 : 0.8,
        "y": local_1_0.introAnimActive(2) ? 1 : 0.8
      });
      v2 = local_1_0.introAnimActive(2) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Column.pop();
  }
  FeaturePage3(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 30
      });
      globalThis.Context.animation({
        "duration": 400,
        "curve": Curve.Ease
      });
      Column.width("100%");
      Column.height("95%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
      Column.opacity(local_1_0.pageTransitioning ? 0 : 1);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("󰖯");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 50
      });
      Text.fontSize(80);
      Text.fontColor({
        "id": 16777270,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(3) ? 1 : 0.4,
        "y": local_1_0.introAnimActive(3) ? 1 : 0.4
      });
      v2 = local_1_0.introAnimActive(3) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("来一场有规划的飞行");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 200
      });
      Text.fontSize(24);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(3) ? 1 : 0.7,
        "y": local_1_0.introAnimActive(3) ? 1 : 0.7
      });
      v2 = local_1_0.introAnimActive(3) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("创建和管理飞行计划，提高飞行准备效率");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 350
      });
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.width("80%");
      Text.scale({
        "x": local_1_0.introAnimActive(3) ? 1 : 0.8,
        "y": local_1_0.introAnimActive(3) ? 1 : 0.8
      });
      v2 = local_1_0.introAnimActive(3) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Column.pop();
  }
  FeaturePage4(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 30
      });
      globalThis.Context.animation({
        "duration": 400,
        "curve": Curve.Ease
      });
      Column.width("100%");
      Column.height("95%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
      Column.opacity(local_1_0.pageTransitioning ? 0 : 1);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("󰃄");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 50
      });
      Text.fontSize(80);
      Text.fontColor({
        "id": 16777270,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(4) ? 1 : 0.4,
        "y": local_1_0.introAnimActive(4) ? 1 : 0.4
      });
      v2 = local_1_0.introAnimActive(4) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("告别纸质，拥抱科技");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 200
      });
      Text.fontSize(24);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(4) ? 1 : 0.7,
        "y": local_1_0.introAnimActive(4) ? 1 : 0.7
      });
      v2 = local_1_0.introAnimActive(4) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("完整的飞行检查单，确保飞行安全\n包含最新各大主流机型的检查单");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 350
      });
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.width("80%");
      Text.scale({
        "x": local_1_0.introAnimActive(4) ? 1 : 0.8,
        "y": local_1_0.introAnimActive(4) ? 1 : 0.8
      });
      v2 = local_1_0.introAnimActive(4) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Column.pop();
  }
  FeaturePage5(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 30
      });
      globalThis.Context.animation({
        "duration": 400,
        "curve": Curve.Ease
      });
      Column.width("100%");
      Column.height("95%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
      Column.opacity(local_1_0.pageTransitioning ? 0 : 1);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("󰇂");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 50
      });
      Text.fontSize(80);
      Text.fontColor({
        "id": 16777270,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(5) ? 1 : 0.4,
        "y": local_1_0.introAnimActive(5) ? 1 : 0.4
      });
      v2 = local_1_0.introAnimActive(5) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("辅助飞行，强的飞起");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 200
      });
      Text.fontSize(24);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(5) ? 1 : 0.7,
        "y": local_1_0.introAnimActive(5) ? 1 : 0.7
      });
      v2 = local_1_0.introAnimActive(5) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("集成电子航图显示，提供直观智能的导航信息");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 350
      });
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.width("80%");
      Text.scale({
        "x": local_1_0.introAnimActive(5) ? 1 : 0.8,
        "y": local_1_0.introAnimActive(5) ? 1 : 0.8
      });
      v2 = local_1_0.introAnimActive(5) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Column.pop();
  }
  FeaturePage6(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 30
      });
      globalThis.Context.animation({
        "duration": 400,
        "curve": Curve.Ease
      });
      Column.width("100%");
      Column.height("95%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
      Column.opacity(local_1_0.pageTransitioning ? 0 : 1);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Row.create({
        "space": 15
      });
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 50
      });
      Row.width("80%");
      Row.justifyContent(FlexAlign.Center);
      Row.scale({
        "x": local_1_0.introAnimActive(6) ? 1 : 0.4,
        "y": local_1_0.introAnimActive(6) ? 1 : 0.4
      });
      v2 = local_1_0.introAnimActive(6) ? 1 : 0;
      Row.opacity(v2);
      globalThis.Context.animation(null);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let acc;
      Button.createWithChild();
      Button.width(80);
      Button.height(80);
      Button.fontSize(14);
      Button.fontColor("#FFFFFF");
      Button.backgroundColor(Color.Transparent);
      Button.systemMaterial(new uiMaterial.ImmersiveMaterial({
        "style": uiMaterial.ImmersiveStyle.ULTRA_THIN,
        "interactive": true
      }));
      Button.borderRadius(40);
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity(function (p0) {}, 0);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity(function (p0) {}, 0);
        }
      });
      acc = new hdsEffect.HdsEffectBuilder().pointLight({
        "options": {
          "color": "#FFFFFF",
          "intensity": 0,
          "height": 100
        },
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT
      }).buildEffect();
      Button.visualEffect(acc);
    }, Button);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create();
      Text.fontSize(24);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      SymbolSpan.create({
        "id": 125831991,
        "type": 40000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, SymbolSpan);
    Text.pop();
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("点光源");
      Button.width(80);
      Button.height(80);
      Button.fontSize(14);
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.backgroundColor(Color.Transparent);
      Button.systemMaterial(new uiMaterial.ImmersiveMaterial({
        "style": uiMaterial.ImmersiveStyle.ULTRA_THIN,
        "interactive": true
      }));
      Button.borderRadius(40);
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity(function (p0) {}, 8);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity(function (p0) {}, 3);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "options": {
          "color": {
            "id": 16777267,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "intensity": 3,
          "height": 100
        },
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let acc;
      Button.createWithChild();
      Button.width(80);
      Button.height(80);
      Button.backgroundColor(Color.Transparent);
      Button.systemMaterial(new uiMaterial.ImmersiveMaterial({
        "style": uiMaterial.ImmersiveStyle.ULTRA_THIN,
        "interactive": true
      }));
      Button.borderRadius(40);
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity(function (p0) {}, 0);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity(function (p0) {}, 0);
        }
      });
      acc = new hdsEffect.HdsEffectBuilder().pointLight({
        "options": {
          "color": "#FFFFFF",
          "intensity": 0,
          "height": 100
        },
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT
      }).buildEffect();
      Button.visualEffect(acc);
    }, Button);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create();
      Text.fontSize(24);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      SymbolSpan.create({
        "id": 125834092,
        "type": 40000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, SymbolSpan);
    Text.pop();
    Button.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      HdsTabs.create({
        "controller": local_1_0.hdsTabsController
      });
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 150
      });
      HdsTabs.barOverlap(true);
      HdsTabs.barPosition(BarPosition.End);
      HdsTabs.vertical(false);
      HdsTabs.barFloatingStyle({
        "barWidth": {
          "smallWidth": 200,
          "mediumWidth": 300,
          "largeWidth": 400
        },
        "barBottomMargin": 0,
        "gradientMask": {
          "maskColor": "#00000000",
          "maskHeight": 92
        },
        "systemMaterialEffect": {
          "materialType": hdsMaterial.MaterialType.IMMERSIVE,
          "materialLevel": hdsMaterial.MaterialLevel.EXQUISITE
        }
      });
      HdsTabs.width("100%");
      HdsTabs.height(60);
      HdsTabs.scale({
        "x": local_1_0.introAnimActive(6) ? 1 : 0.4,
        "y": local_1_0.introAnimActive(6) ? 1 : 0.4
      });
      v2 = local_1_0.introAnimActive(6) ? 1 : 0;
      HdsTabs.opacity(v2);
      globalThis.Context.animation(null);
    }, HdsTabs);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TabContent.create(function () {
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Column.create();
          Column.width("100%");
          Column.height("100%");
          Column.backgroundColor("#00000000");
        }, Column);
        Column.pop();
      });
      TabContent.tabBar(new BottomTabBarStyle({
        "id": 125830095,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      }, ""));
    }, TabContent);
    TabContent.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TabContent.create(function () {
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Column.create();
          Column.width("100%");
          Column.height("100%");
          Column.backgroundColor("#00000000");
        }, Column);
        Column.pop();
      });
      TabContent.tabBar(new BottomTabBarStyle({
        "id": 125830038,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      }, ""));
    }, TabContent);
    TabContent.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TabContent.create(function () {
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Column.create();
          Column.width("100%");
          Column.height("100%");
          Column.backgroundColor("#00000000");
        }, Column);
        Column.pop();
      });
      TabContent.tabBar(new BottomTabBarStyle({
        "id": 125830097,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      }, ""));
    }, TabContent);
    TabContent.pop();
    HdsTabs.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("沉浸式点光源视效");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 200
      });
      Text.fontSize(24);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(6) ? 1 : 0.7,
        "y": local_1_0.introAnimActive(6) ? 1 : 0.7
      });
      v2 = local_1_0.introAnimActive(6) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("全新点光源视觉效果，带来更沉浸的交互体验\n按钮交互时呈现柔和光影变化\n感受发光效果以及被照亮的受光效果");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 350
      });
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.width("80%");
      Text.scale({
        "x": local_1_0.introAnimActive(6) ? 1 : 0.8,
        "y": local_1_0.introAnimActive(6) ? 1 : 0.8
      });
      v2 = local_1_0.introAnimActive(6) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Column.pop();
  }
  FeaturePage7(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 30
      });
      globalThis.Context.animation({
        "duration": 400,
        "curve": Curve.Ease
      });
      Column.width("100%");
      Column.height("95%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
      Column.opacity(local_1_0.pageTransitioning ? 0 : 1);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isAgentSupport) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2;
            __Common__.create();
            globalThis.Context.animation({
              "duration": 900,
              "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
              "delay": 50
            });
            __Common__.width(80);
            __Common__.height(80);
            __Common__.scale({
              "x": local_1_0.introAnimActive(7) ? 1 : 0.4,
              "y": local_1_0.introAnimActive(7) ? 1 : 0.4
            });
            v2 = local_1_0.introAnimActive(7) ? 1 : 0;
            __Common__.opacity(v2);
            globalThis.Context.animation(null);
          }, __Common__);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v0 /*FunctionComponent*/;
            if (p1) {
              v0 = new FunctionComponent(local_1_0, {
                "agentId": "agentd3cb1c79a8a842cdb386be94c1bd6a68",
                "onError": function (p0) {
                  hilog.error(1, "AgentExample", "err: " + JSON.stringify(p0) + ", message: " + p0.message + "");
                },
                "options": {
                  "title": "    AI",
                  "queryText": "你好，我是LDP FLY AI助手，有什么可以帮助你的吗？",
                  "isShowShadow": true
                },
                "controller": local_1_0.aiAgentController
              }, undefined, p0, function () {}, {
                "page": "entry/src/main/ets/pages/Index.ets",
                "line": 3412,
                "col": 9
              });
              ViewPU.create(v0);
              v0.paramsGenerator_ = function () {
                return {
                  "agentId": "agentd3cb1c79a8a842cdb386be94c1bd6a68",
                  "onError": function (p0) {
                    hilog.error(1, "AgentExample", "err: " + JSON.stringify(p0) + ", message: " + p0.message + "");
                  },
                  "options": {
                    "title": "    AI",
                    "queryText": "你好，我是LDP FLY AI助手，有什么可以帮助你的吗？",
                    "isShowShadow": true
                  },
                  "controller": local_1_0.aiAgentController
                };
              };
            } else {
              local_1_0.updateStateVarsOfChildByElmtId(p0, {});
            }
          }, {
            "name": "FunctionComponent"
          });
          __Common__.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2;
            Text.create("󰔳");
            globalThis.Context.animation({
              "duration": 900,
              "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
              "delay": 50
            });
            Text.fontSize(80);
            Text.fontColor({
              "id": 16777270,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.scale({
              "x": local_1_0.introAnimActive(7) ? 1 : 0.4,
              "y": local_1_0.introAnimActive(7) ? 1 : 0.4
            });
            v2 = local_1_0.introAnimActive(7) ? 1 : 0;
            Text.opacity(v2);
            globalThis.Context.animation(null);
          }, Text);
          Text.pop();
        });
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("AI智能飞行助手");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 200
      });
      Text.fontSize(24);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.scale({
        "x": local_1_0.introAnimActive(7) ? 1 : 0.7,
        "y": local_1_0.introAnimActive(7) ? 1 : 0.7
      });
      v2 = local_1_0.introAnimActive(7) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2;
      Text.create("内置LDP飞行助手智能体，提供智能化飞行辅助\n协助制定飞行计划，提升飞行效率");
      globalThis.Context.animation({
        "duration": 900,
        "curve": curves.springCurve(0.3, 0.9, 0.5, 1),
        "delay": 350
      });
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.width("80%");
      Text.scale({
        "x": local_1_0.introAnimActive(7) ? 1 : 0.8,
        "y": local_1_0.introAnimActive(7) ? 1 : 0.8
      });
      v2 = local_1_0.introAnimActive(7) ? 1 : 0;
      Text.opacity(v2);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Column.pop();
  }
  async handleStartButtonClick() {
    let local_1_0 = this;
    try {
      local_1_0.transitionToMain = true;
      setTimeout(async function () {
        let v0 = await preferences.getPreferences(getContext(local_1_0), "AppPreferences");
        await v0.put("hasUserClickedStart", true);
        await v0.flush();
        local_1_0.transitionCompleted = true;
        local_1_0.showIntro = false;
        local_1_0.mainContentLoaded = true;
        setTimeout(function () {
          local_1_0.showWelcomeDialog = true;
        }, 300);
        await v0.put("hasShownWelcomeDialog", true);
        await v0.flush();
        return undefined;
      }, 800);
    } catch (catchAcc) {
      console.error("保存用户点击状态失败:", catchAcc);
      local_1_0.showIntro = false;
    }
    return undefined;
  }
  WelcomeDialog(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.showWelcomeDialog && local_1_0.mainContentLoaded) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            globalThis.Context.animation({
              "duration": 300,
              "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99)
            });
            Column.width("100%");
            Column.height("100%");
            Column.backgroundColor("#00000099");
            Column.blur(10);
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.zIndex(2000);
            Column.opacity(local_1_0.showWelcomeDialog ? 1 : 0);
            globalThis.Context.animation(null);
          }, Column);
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.height("100%");
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.zIndex(2001);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v4;
            Column.create({
              "space": 20
            });
            globalThis.Context.animation({
              "duration": 400,
              "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99),
              "delay": 150
            });
            Column.width("90%");
            Column.padding(30);
            Column.backgroundColor("#ffffff");
            Column.borderRadius(20);
            Column.shadow({
              "radius": 15,
              "color": "#00000033",
              "offsetX": 0,
              "offsetY": 5
            });
            v4 = {
              "scale": null
            };
            v4.scale = {
              "x": local_1_0.showWelcomeDialog ? 1 : 0.8,
              "y": local_1_0.showWelcomeDialog ? 1 : 0.8
            };
            Column.transform(v4);
            Column.opacity(local_1_0.showWelcomeDialog ? 1 : 0);
            globalThis.Context.animation(null);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("欢迎使用 LDP FLY EFB");
            globalThis.Context.animation({
              "duration": 400,
              "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99),
              "delay": 150
            });
            Text.fontSize(24);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor("#333333");
            Text.textAlign(TextAlign.Center);
            Text.scale({
              "x": local_1_0.showWelcomeDialog ? 1 : 0.8,
              "y": local_1_0.showWelcomeDialog ? 1 : 0.8
            });
            Text.opacity(local_1_0.showWelcomeDialog ? 1 : 0);
            globalThis.Context.animation(null);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create({
              "space": 15
            });
            Column.width("90%");
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("感谢您选择 「LDP FLY EFB」");
            globalThis.Context.animation({
              "duration": 400,
              "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99),
              "delay": 200
            });
            Text.fontSize(16);
            Text.fontColor("#666666");
            Text.textAlign(TextAlign.Center);
            Text.scale({
              "x": local_1_0.showWelcomeDialog ? 1 : 0.8,
              "y": local_1_0.showWelcomeDialog ? 1 : 0.8
            });
            Text.opacity(local_1_0.showWelcomeDialog ? 1 : 0);
            globalThis.Context.animation(null);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("应用反馈路径：");
            globalThis.Context.animation({
              "duration": 400,
              "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99),
              "delay": 250
            });
            Text.fontSize(16);
            Text.fontColor("#333333");
            Text.fontWeight(FontWeight.Medium);
            Text.scale({
              "x": local_1_0.showWelcomeDialog ? 1 : 0.8,
              "y": local_1_0.showWelcomeDialog ? 1 : 0.8
            });
            Text.opacity(local_1_0.showWelcomeDialog ? 1 : 0);
            globalThis.Context.animation(null);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create({
              "space": 10
            });
            Column.width("100%");
            Column.padding({
              "left": 20
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create({
              "space": 8
            });
            globalThis.Context.animation({
              "duration": 400,
              "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99),
              "delay": 300
            });
            Row.scale({
              "x": local_1_0.showWelcomeDialog ? 1 : 0.8,
              "y": local_1_0.showWelcomeDialog ? 1 : 0.8
            });
            Row.opacity(local_1_0.showWelcomeDialog ? 1 : 0);
            globalThis.Context.animation(null);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("1.");
            Text.fontSize(14);
            Text.fontColor("#666666");
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("发送邮件至support@ldpfly.cn");
            Text.fontSize(14);
            Text.fontColor("#666666");
          }, Text);
          Text.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create({
              "space": 8
            });
            globalThis.Context.animation({
              "duration": 400,
              "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99),
              "delay": 350
            });
            Row.scale({
              "x": local_1_0.showWelcomeDialog ? 1 : 0.8,
              "y": local_1_0.showWelcomeDialog ? 1 : 0.8
            });
            Row.opacity(local_1_0.showWelcomeDialog ? 1 : 0);
            globalThis.Context.animation(null);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("2.");
            Text.fontSize(14);
            Text.fontColor("#666666");
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("填写表单邮件");
            Text.fontSize(14);
            Text.fontColor("#666666");
          }, Text);
          Text.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create({
              "space": 8
            });
            globalThis.Context.animation({
              "duration": 400,
              "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99),
              "delay": 400
            });
            Row.scale({
              "x": local_1_0.showWelcomeDialog ? 1 : 0.8,
              "y": local_1_0.showWelcomeDialog ? 1 : 0.8
            });
            Row.opacity(local_1_0.showWelcomeDialog ? 1 : 0);
            globalThis.Context.animation(null);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("3.");
            Text.fontSize(14);
            Text.fontColor("#666666");
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("发送邮件到邮箱即可");
            Text.fontSize(14);
            Text.fontColor("#666666");
          }, Text);
          Text.pop();
          Row.pop();
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("如遇到任何问题，请通过上述路径反馈给我们，我们将尽快处理。");
            globalThis.Context.animation({
              "duration": 400,
              "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99),
              "delay": 450
            });
            Text.fontSize(14);
            Text.fontColor("#999999");
            Text.textAlign(TextAlign.Center);
            Text.scale({
              "x": local_1_0.showWelcomeDialog ? 1 : 0.8,
              "y": local_1_0.showWelcomeDialog ? 1 : 0.8
            });
            Text.opacity(local_1_0.showWelcomeDialog ? 1 : 0);
            globalThis.Context.animation(null);
          }, Text);
          Text.pop();
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v3;
            Button.createWithLabel("我已阅读");
            globalThis.Context.animation({
              "duration": 300,
              "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99)
            });
            Button.fontSize(16);
            Button.fontColor("#ffffff");
            Button.backgroundColor("#007AFF");
            Button.borderRadius(25);
            Button.width(120);
            Button.height(40);
            Button.onClick(function () {
              local_1_0.handleCloseWelcomeDialog();
            });
            Button.scale({
              "x": local_1_0.isReadButtonPressed ? 0.9 : 1,
              "y": local_1_0.isReadButtonPressed ? 0.9 : 1
            });
            Button.onTouch(function (p0) {
              let v6, acc;
              if (p0.type === TouchType.Down) {
                Context.animateTo({
                  "duration": 100,
                  "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99)
                }, function () {
                  local_1_0.isReadButtonPressed = true;
                });
              } else if ((acc = p0.type === TouchType.Up, p0.type !== TouchType.Up) && p0.type !== TouchType.Cancel) {
                v6 = {
                  "duration": 150,
                  "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99)
                };
                acc = function () {
                  local_1_0.isReadButtonPressed = false;
                };
                Context.animateTo(v6, acc);
                if (p0.type === TouchType.Up) {
                  setTimeout(function () {
                    local_1_0.handleCloseWelcomeDialog();
                  }, 100);
                }
              }
            });
            globalThis.Context.animation(null);
            globalThis.Context.animation({
              "duration": 400,
              "curve": curves.springCurve(0.33, 0.01, 0.68, 0.99),
              "delay": 500
            });
            v3 = {
              "radius": local_1_0.isReadButtonPressed ? 2 : 8,
              "color": "#00000033",
              "offsetX": 0,
              "offsetY": local_1_0.isReadButtonPressed ? 1 : 4
            };
            Button.shadow(v3);
            v3 = {
              "scale": null
            };
            v3.scale = {
              "x": local_1_0.showWelcomeDialog ? 1 : 0.5,
              "y": local_1_0.showWelcomeDialog ? 1 : 0.5
            };
            Button.transform(v3);
            Button.opacity(local_1_0.showWelcomeDialog ? 1 : 0);
            globalThis.Context.animation(null);
          }, Button);
          Button.pop();
          Column.pop();
          Column.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
  }
  UpdateContentSheetBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.padding(20);
      Column.height("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Column.create();
      Column.width("100%");
      Column.height(150);
      Column.borderRadius(10);
      v2 = new hdsEffect.HdsEffectBuilder().shaderEffect({
        "effectType": hdsEffect.EffectType.UV_BACKGROUND_FLOW_LIGHT,
        "animation": {
          "duration": 10000,
          "iterations": -1,
          "autoPlay": true,
          "onFinish": function () {
            console.info("Flow light animation finished");
          }
        }
      }).buildEffect();
      Column.visualEffect(v2);
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.margin({
        "bottom": 4
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("LDP FLY ");
      Text.fontSize(24);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#ffffff");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("ADS");
      Text.fontSize(24);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#87CEFA");
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("7.0.1.813丨HarmonyOS 7.0.0");
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Scroll.create();
      Scroll.backgroundColor({
        "id": 16777268,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Scroll.edgeEffect(EdgeEffect.Spring);
      Scroll.borderRadius(10);
      Scroll.layoutWeight(1);
      Scroll.margin({
        "top": 15
      });
    }, Scroll);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.padding({
        "left": 16,
        "right": 16
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("LDP FLY EFB 版本更新详情");
      Text.fontSize(18);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.margin({
        "top": 10,
        "bottom": 10
      });
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("亲爱的用户，通过本次更新，LDP FLY ADS升级至7.0.1.813版本，新版本将为您带来功能更新，应用，手表设备支持和部分界面重构，欢迎您进行体验。");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.margin({
        "bottom": 20
      });
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.margin({
        "bottom": 20
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.margin({
        "bottom": 10
      });
      Row.width("100%");
      Row.alignItems(VerticalAlign.Center);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("󰀠");
      Text.fontSize(24);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("系统修复");
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.layoutWeight(1);
      Text.margin({
        "left": 10
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 8
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("1.修复托盘在平板设备下的问题");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Start);
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("2.修复主页悬浮页签栏及用户设置页面在Pura X，Pura X Max及折叠屏设备显示异常");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Start);
      Text.width("100%");
    }, Text);
    Text.pop();
    Column.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.margin({
        "bottom": 20
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.margin({
        "bottom": 10
      });
      Row.width("100%");
      Row.alignItems(VerticalAlign.Center);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("󰊔");
      Text.fontSize(24);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("系统新增");
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.layoutWeight(1);
      Text.margin({
        "left": 10
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 8
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("1.全新沉浸光感视效，闪控球，UI整体优化");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Start);
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("2.LDP FLY LINK测试版上线，支持X-Plane11/12模拟器操控");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Start);
      Text.width("100%");
    }, Text);
    Text.pop();
    Column.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.margin({
        "bottom": 20
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.margin({
        "bottom": 10
      });
      Row.width("100%");
      Row.alignItems(VerticalAlign.Center);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("󰏎");
      Text.fontSize(24);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("手表端更新日志");
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.layoutWeight(1);
      Text.margin({
        "left": 10
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 8
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("1.手表端上线预告");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Start);
      Text.width("100%");
    }, Text);
    Text.pop();
    Column.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.margin({
        "bottom": 20
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.margin({
        "bottom": 10
      });
      Row.width("100%");
      Row.alignItems(VerticalAlign.Center);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("󰈲");
      Text.fontSize(24);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("更新预告");
      Text.fontSize(16);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.layoutWeight(1);
      Text.margin({
        "left": 10
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 8
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("1.手表端飞行计划查看");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Start);
      Text.width("100%");
    }, Text);
    Text.pop();
    Column.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("前往应用市场更新");
      Button.backgroundColor("#007AFF");
      Button.borderRadius(20);
      Button.width("80%");
      Button.height(40);
      Button.fontColor("#ffffff");
      Button.fontSize(14);
      Button.fontWeight(FontWeight.Medium);
      Button.margin({
        "top": 10,
        "bottom": 20
      });
      Button.onTouch(function (p0) {
        let v4, acc;
        if (p0.type === TouchType.Down) {
          Context.animateTo({
            "duration": 100,
            "curve": curves.springMotion(0.5, 0.6)
          }, function () {
            local_1_0.updateContentPressed = true;
            local_1_0.marketButtonPressed = true;
          });
        } else if ((acc = p0.type === TouchType.Up, p0.type !== TouchType.Up) && p0.type !== TouchType.Cancel) {
          v4 = {
            "duration": 150,
            "curve": curves.springMotion(0.5, 0.6)
          };
          acc = function () {
            local_1_0.updateContentPressed = false;
            local_1_0.marketButtonPressed = false;
          };
          Context.animateTo(v4, acc);
          if (p0.type === TouchType.Up) {
            setTimeout(function () {
              getContext(local_1_0).openLink("https://appgallery.huawei.com/app/detail?id=com.example.ldpflyefb", {
                "appLinkingOnly": false
              }).then(function () {
                console.log("OpenLink success.");
              }).catch(function (p0) {
                console.log("Openlink failed. Code: " + p0.code + ", message is " + p0.message + "");
                promptAction.showToast({
                  "message": "打开应用市场失败，请确保已安装华为鸿蒙应用市场",
                  "duration": 2000
                });
              });
            }, 100);
          }
        }
      });
      Button.scale({
        "x": local_1_0.updateContentPressed ? 0.96 : 1,
        "y": local_1_0.updateContentPressed ? 0.96 : 1
      });
    }, Button);
    Button.pop();
    Column.pop();
    Scroll.pop();
    Column.pop();
  }
  InstructionBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Scroll.create();
      Scroll.width("100%");
      Scroll.layoutWeight(1);
    }, Scroll);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 15
      });
      Column.padding(20);
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("欢迎使用LDP FLY EFB");
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#007AFF");
      Text.textAlign(TextAlign.Center);
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Divider.create();
      Divider.color("#666666");
      Divider.margin({
        "top": 10,
        "bottom": 10
      });
    }, Divider);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 12
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create({
        "space": 8
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("•");
      Text.fontSize(16);
      Text.fontColor("#007AFF");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("地图功能：实时显示在线飞行器和管制员位置");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create({
        "space": 8
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("•");
      Text.fontSize(16);
      Text.fontColor("#007AFF");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("气象查询：获取全球机场实时气象信息");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create({
        "space": 8
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("•");
      Text.fontSize(16);
      Text.fontColor("#007AFF");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("飞行计划：创建和管理您的飞行计划");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create({
        "space": 8
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("•");
      Text.fontSize(16);
      Text.fontColor("#007AFF");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("检查单：提供主流机型的标准化检查单");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create({
        "space": 8
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("•");
      Text.fontSize(16);
      Text.fontColor("#007AFF");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("设置功能：个性化配置和数据管理");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    Row.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Divider.create();
      Divider.color("#666666");
      Divider.margin({
        "top": 10,
        "bottom": 10
      });
    }, Divider);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
      Column.width("100%");
      Column.padding({
        "top": 10
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("使用说明");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#007AFF");
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("1. 地图页面：查看实时飞行数据，点击航班可查看详细信息。地图页面会显示所有在线的飞行员和管制员位置。");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("2. 气象页面：查询全球机场的实时气象信息。您可以搜索任何机场的气象数据，包括风速、能见度、云层等信息。");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("3. 飞行计划：创建、保存和管理您的飞行计划。您可以输入起飞机场、目的地机场、航路等信息。");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("4. 检查单：按照标准程序完成飞行前检查。提供主流机型的标准化检查单，帮助您确保飞行安全。");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("注意：LDP FLY EFB提供的数据基于现实进行了部分修改，用户不得用于现实飞行。");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
      Column.width("100%");
      Column.padding({
        "top": 15
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("开发者的话");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#007AFF");
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("感谢您选择LDP FLY EFB，我们致力于为模拟飞行爱好者提供专业、便捷的电子飞行包应用。");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("本应用专为HarmonyOS NEXT设计，充分利用系统特性，为您提供流畅丝滑的操作体验。我们不断优化功能和界面，力求给您带来最佳的使用体验。");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("如果您有任何建议或遇到问题，请通过系统信息页面的版权信息联系我们。您的反馈是我们不断改进的动力。");
      Text.fontSize(14);
      Text.fontColor({
        "id": 16777275,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("—— CAPTAIN 1275");
      Text.fontSize(14);
      Text.fontColor("#007AFF");
      Text.width("100%");
      Text.textAlign(TextAlign.End);
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("提示：向上拖拽可展开更多内容");
      Text.fontSize(12);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.width("100%");
    }, Text);
    Text.pop();
    Column.pop();
    Scroll.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("关闭");
      Button.onClick(function () {
        local_1_0.isSheetShow = false;
      });
      Button.backgroundColor("#007AFF");
      Button.borderRadius(20);
      Button.width(100);
      Button.height(40);
      Button.margin({
        "top": 20,
        "bottom": 20
      });
    }, Button);
    Button.pop();
    Column.pop();
  }
  handleCloseWelcomeDialog() {
    let local_1_0 = this;
    Context.animateTo({
      "duration": 300,
      "curve": Curve.FastOutSlowIn
    }, function () {
      local_1_0.showWelcomeDialog = false;
    });
  }
  confirmLogoutFromIndex() {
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
          local_1_0.logoutFromIndex();
        }
      }],
      "cancel": function () {
        console.log("关闭退出确认弹窗");
      }
    });
  }
  async logoutFromIndex() {
    let v0;
    let local_1_0 = this;
    try {
      v0 = await preferences.getPreferences(getContext(local_1_0), "AppPreferences");
      await v0.put("userLoggedIn", false);
      await v0.delete("userNickname");
      await v0.delete("userQQ");
      await v0.flush();
      local_1_0.isUserLoggedIn = false;
      local_1_0.userNickname = "未登录";
      local_1_0.userAvatarUrl = "";
      promptAction.showToast({
        "message": "退出登录成功，正在重新加载应用...",
        "duration": 2000
      });
      setTimeout(function () {
        local_1_0.restartAppFromIndex();
      }, 2000);
      console.log("User logged out successfully");
    } catch (catchAcc) {
      console.error("Failed to logout:", catchAcc);
      promptAction.showToast({
        "message": "退出登录失败",
        "duration": 2000
      });
    }
    return undefined;
  }
  restartAppFromIndex() {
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
  tabContentBuilder(p0, p1) {
    let local_1_1 = this;
    let local_1_0 = p0;
    local_1_1.observeComponentCreation2(function (p0, p1) {
      List.create();
    }, List);
    local_1_1.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_1.forEachUpdateFunction(p0, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], function (p0) {
        let local_2_0, local_2_1;
        local_2_1 = function (p0, p1) {
          ViewStackProcessor.StartGetAccessRecordingFor(p0);
          ListItem.create(local_2_0, true);
          if (!p1) {
            ListItem.pop();
          }
          ViewStackProcessor.StopGetAccessRecording();
        };
        local_2_0 = function (p0, p1) {
          local_2_1(p0, p1);
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Column.create();
          }, Column);
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.height(200);
            Row.width("100%");
          }, Row);
          Row.pop();
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.width("100%");
            Row.height(50);
            Row.background(local_1_0);
          }, Row);
          Row.pop();
          Column.pop();
          ListItem.pop();
        };
        local_1_1.observeComponentCreation2(function (p0, p1) {
          ListItem.create(local_2_0, true);
        }, ListItem);
        ListItem.pop();
      });
    }, ForEach);
    ForEach.pop();
    List.pop();
  }
  miniBarBuilder(p0) {
    this.observeComponentCreation2(function (p0, p1) {
      Row.create();
    }, Row);
    this.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width(48);
      Column.height(48);
      Column.justifyContent(FlexAlign.Center);
    }, Column);
    this.observeComponentCreation2(function (p0, p1) {
      Image.create({
        "id": 16777339,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Image.width(40);
      Image.height(40);
      Image.borderRadius(40);
    }, Image);
    Column.pop();
    this.observeComponentCreation2(function (p0, p1) {
      Text.create("Hello");
    }, Text);
    Text.pop();
    this.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width(48);
      Column.height(48);
      Column.justifyContent(FlexAlign.Center);
    }, Column);
    this.observeComponentCreation2(function (p0, p1) {
      Image.create({
        "id": 125830396,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Image.width(40);
      Image.height(40);
      Image.borderRadius(40);
    }, Image);
    Column.pop();
    Row.pop();
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.grayscale(local_1_0.grayscaleValue);
      Column.width("100%");
      Column.height("100%");
      Column.margin({
        "left": 0,
        "right": 0,
        "top": 0,
        "bottom": 0
      });
      Column.padding({
        "left": 0,
        "right": 0,
        "top": 0,
        "bottom": 0
      });
      Column.bindSheet({
        "value": local_1_0.isUpdateContentSheetShow,
        "changeEvent": function (p0) {
          local_1_0.isUpdateContentSheetShow = p0;
        }
      }, {
        "builder": function () {
          local_1_0.UpdateContentSheetBuilder();
        }
      }, {
        "preferType": SheetType.CENTER,
        "detents": [SheetSize.LARGE, SheetSize.MEDIUM],
        "dragBar": true,
        "showClose": true,
        "title": {
          "title": "更新内容",
          "subtitle": "LDP FLY EFB 版本详情"
        },
        "backgroundColor": Color.Transparent,
        "systemMaterial": new uiMaterial.ImmersiveMaterial({
          "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
        })
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.showIntro) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Stack.create();
            Stack.width("100%");
            Stack.height("100%");
          }, Stack);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v0 = 1;
            Column.create();
            globalThis.Context.animation({
              "duration": 800,
              "curve": Curve.EaseInOut
            });
            if (local_1_0.transitionToMain) {
              if (!local_1_0.transitionCompleted) {
                v0 = 0;
              }
            }
            Column.opacity(v0);
            Column.blur(local_1_0.transitionToMain ? 20 : 0);
            globalThis.Context.animation(null);
          }, Column);
          local_1_0.IntroPage.bind(local_1_0)();
          Column.pop();
          Stack.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v0 = 1;
            Stack.create();
            globalThis.Context.animation({
              "duration": 800,
              "curve": Curve.EaseInOut
            });
            if (local_1_0.transitionToMain) {
              if (!local_1_0.transitionCompleted) {
                v0 = 0;
              }
            }
            Stack.opacity(v0);
            globalThis.Context.animation(null);
            Stack.width("100%");
            Stack.height("100%");
          }, Stack);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.selectedIndexBackground) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Image.create(local_1_0.selectedIndexBackground);
                  Image.objectFit(ImageFit.Cover);
                  Image.width("100%");
                  Image.height("100%");
                  Image.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
                }, Image);
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            HdsNavigation.create(new NavPathStack(), {
              "moduleName": "entry",
              "pagePath": "entry/src/main/ets/pages/Index",
              "isUserCreateStack": false
            });
            HdsNavigation.mode(NavigationMode.Stack);
            HdsNavigation.titleBar({
              "content": {
                "title": {
                  "mainTitle": local_1_0.message,
                  "subTitle": local_1_0.subTitle
                },
                "menu": local_1_0.menus
              },
              "style": {
                "scrollEffectOpts": {
                  "enableScrollEffect": false,
                  "scrollEffectType": ScrollEffectType.GRADIENT_BLUR
                },
                "systemMaterialEffect": {
                  "materialType": hdsMaterial.MaterialType.ADAPTIVE,
                  "materialLevel": hdsMaterial.MaterialLevel.EXQUISITE
                }
              },
              "avoidLayoutSafeArea": false,
              "enableComponentSafeArea": false
            });
            HdsNavigation.bindToScrollable([local_1_0.scrollerForScroll]);
            HdsNavigation.hideBackButton(true);
            HdsNavigation.titleMode(HdsNavigationTitleMode.MINI);
            HdsNavigation.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP, LayoutSafeAreaEdge.BOTTOM]);
            HdsNavigation.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
            HdsNavigation.bindSheet({
              "value": local_1_0.showPrivacyPolicy,
              "changeEvent": function (p0) {
                local_1_0.showPrivacyPolicy = p0;
              }
            }, {
              "builder": function () {
                local_1_0.PrivacyPolicyBuilder();
              }
            }, {
              "preferType": SheetType.CENTER,
              "detents": [SheetSize.MEDIUM],
              "dragBar": true,
              "showClose": false,
              "backgroundColor": Color.Transparent,
              "systemMaterial": new uiMaterial.ImmersiveMaterial({
                "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
              }),
              "onWillDismiss": function (p0) {}
            });
          }, HdsNavigation);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            HdsTabs.create({
              "controller": local_1_0.hdsTabsController
            });
            HdsTabs.barOverlap(true);
            HdsTabs.barPosition(BarPosition.End);
            HdsTabs.vertical(false);
            HdsTabs.scrollable(false);
            HdsTabs.animationDuration(200);
            HdsTabs.onChange(function (p0) {
              local_1_0.currentIndex = p0;
            });
            HdsTabs.barFloatingStyle({
              "barWidth": {
                "smallWidth": 300,
                "mediumWidth": 440,
                "largeWidth": 560
              },
              "barBottomMargin": 28,
              "gradientMask": {
                "maskColor": "#00000000",
                "maskHeight": 92
              },
              "systemMaterialEffect": {
                "materialType": hdsMaterial.MaterialType.IMMERSIVE,
                "materialLevel": hdsMaterial.MaterialLevel.EXQUISITE
              }
            });
            HdsTabs.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
          }, HdsTabs);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            ForEach.create();
            local_1_0.forEachUpdateFunction(p0, [0, 1, 2, 3, 4], function (p0) {
              local_1_0.TabContentBuilder.bind(local_1_0)(p0);
            });
          }, ForEach);
          ForEach.pop();
          HdsTabs.pop();
          HdsNavigation.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.showIndexBackgroundOptions) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.IndexBackgroundOptions.bind(local_1_0)();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
          Stack.pop();
        });
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.showWelcomeDialog) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.WelcomeDialog.bind(local_1_0)();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Column.pop();
  }
  async loadIndexBackground() {
    let v0;
    try {
      v0 = await (await preferences.getPreferences(getContext(), "IndexBackground")).get("backgroundImage", "");
      if (v0) {
        this.selectedIndexBackground = v0;
      }
    } catch (catchAcc) {
      console.error("Load index bg failed:", catchAcc.code, catchAcc.message);
    }
    return undefined;
  }
  async loadHomeMapMode() {
    let v0;
    try {
      v0 = await (await preferences.getPreferences(getContext(), "AppPreferences")).get("homeMapWebMode", false);
      AppStorage.setOrCreate("homeMapWebMode", v0);
      this.homeMapWebMode = v0;
    } catch (catchAcc) {
      console.error("Load homeMapWebMode failed:", catchAcc.code, catchAcc.message);
    }
    return undefined;
  }
  async saveIndexBackground(p0) {
    let v0;
    try {
      v0 = await preferences.getPreferences(getContext(), "IndexBackground");
      await v0.put("backgroundImage", p0);
      await v0.flush();
      this.selectedIndexBackground = p0;
    } catch (catchAcc) {
      console.error("Save index bg failed:", catchAcc.code, catchAcc.message);
    }
    return undefined;
  }
  async resetIndexBackground() {
    try {
      await (await preferences.getPreferences(getContext(), "IndexBackground")).delete("backgroundImage");
      this.selectedIndexBackground = "";
    } catch (catchAcc) {
      console.error("Reset index bg failed:", catchAcc.code, catchAcc.message);
    }
    return undefined;
  }
  selectIndexImageFromGallery() {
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
          local_1_0.saveIndexBackground(p0.photoUris[v0]);
          local_1_0.hideIndexBackgroundOptions();
        }
      });
      acc.catch(function (p0) {
        console.error("Select image failed:", p0.code, p0.message);
      });
    } catch (catchAcc) {
      console.error("Select image error:", catchAcc.code, catchAcc.message);
    }
  }
  showIndexBackgroundOptionsDialog() {
    let local_1_0 = this;
    local_1_0.showIndexBackgroundOptions = true;
    setTimeout(function () {
      local_1_0.indexBackgroundOptionsVisible = true;
    }, 10);
  }
  hideIndexBackgroundOptions() {
    let local_1_0 = this;
    local_1_0.indexBackgroundOptionsVisible = false;
    setTimeout(function () {
      local_1_0.showIndexBackgroundOptions = false;
    }, 300);
  }
  IndexBackgroundOptions(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 300,
        "curve": Curve.EaseInOut
      });
      Column.width("100%");
      Column.height("100%");
      Column.backgroundColor("#00000099");
      Column.opacity(local_1_0.indexBackgroundOptionsVisible ? 1 : 0);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Blank.create();
      Blank.onClick(function () {
        local_1_0.hideIndexBackgroundOptions();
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
        "curve": Curve.EaseOut
      });
      Column.width("90%");
      Column.padding(20);
      Column.backgroundColor("rgba(255, 255, 255, 0.4)");
      Column.backgroundBlurStyle(BlurStyle.Thin);
      Column.borderRadius(15);
      Column.scale({
        "x": local_1_0.indexBackgroundOptionsVisible ? 1 : 0.8,
        "y": local_1_0.indexBackgroundOptionsVisible ? 1 : 0.8
      });
      Column.opacity(local_1_0.indexBackgroundOptionsVisible ? 1 : 0);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("背景设置");
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor({
        "id": 125830982,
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
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("选择背景图片");
      Button.onClick(function () {
        local_1_0.selectIndexImageFromGallery();
      });
      Button.fontSize(16);
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.backgroundColor("rgba(255, 255, 255, 0.4)");
      Button.backgroundBlurStyle(BlurStyle.Thin);
      Button.borderRadius(10);
      Button.width("80%");
      Button.height(45);
      Button.margin({
        "bottom": 15
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("重置背景");
      Button.onClick(function () {
        local_1_0.resetIndexBackground();
        local_1_0.hideIndexBackgroundOptions();
      });
      Button.fontSize(16);
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.backgroundColor("rgba(255, 255, 255, 0.4)");
      Button.backgroundBlurStyle(BlurStyle.Thin);
      Button.borderRadius(10);
      Button.width("80%");
      Button.height(45);
      Button.margin({
        "bottom": 15
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("取消");
      Button.onClick(function () {
        local_1_0.hideIndexBackgroundOptions();
      });
      Button.fontSize(16);
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.backgroundColor("rgba(255, 255, 255, 0.4)");
      Button.backgroundBlurStyle(BlurStyle.Thin);
      Button.borderRadius(10);
      Button.width("80%");
      Button.height(45);
    }, Button);
    Button.pop();
    Column.pop();
    Column.pop();
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new Index(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/Index",
  "pageFullPath": "entry/src/main/ets/pages/Index",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
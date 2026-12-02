/*
* class name:L&entry/src/main/ets/pages/activity&;
* Source code created from a .abc file.
*/
import { HdsNavigation } from "@hms:hds.hdsBaseComponent";
import { HdsNavigationTitleMode } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { appCalendar } from "@normalized:N&&&entry/src/main/ets/entryability/EntryAbility&";
import calendarManager from "@ohos:calendarManager";
import cryptoFramework from "@ohos:security.cryptoFramework";
import dataPreferences from "@ohos:data.preferences";
import deviceInfo from "@ohos:deviceInfo";
import { ensureCalendarReady } from "@normalized:N&&&entry/src/main/ets/entryability/EntryAbility&";
import { hdsEffect } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import http from "@ohos:net.http";
import promptAction from "@ohos:promptAction";
import uiMaterial from "@ohos:arkui.uiMaterial";
import userAuth from "@ohos:userIAM.userAuth";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class ActivityList extends ViewPU {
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
    v1.__activities = new ObservedPropertyObjectPU([], v1, "activities");
    v1.__isLoading = new ObservedPropertySimplePU(false, v1, "isLoading");
    v1.__isRegisterSheetShow = new ObservedPropertySimplePU(false, v1, "isRegisterSheetShow");
    v1.__selectedActivity = new ObservedPropertyObjectPU(null, v1, "selectedActivity");
    v1.__isDetailLoading = new ObservedPropertySimplePU(false, v1, "isDetailLoading");
    v1.__registrationType = new ObservedPropertySimplePU(null, v1, "registrationType");
    v1.__seat = new ObservedPropertySimplePU("", v1, "seat");
    v1.__controllerCid = new ObservedPropertySimplePU("", v1, "controllerCid");
    v1.__controllerPassword = new ObservedPropertySimplePU("", v1, "controllerPassword");
    v1.__seats = new ObservedPropertyObjectPU([], v1, "seats");
    v1.__selectedSeatIndex = new ObservedPropertySimplePU(-1, v1, "selectedSeatIndex");
    v1.__isSeatsLoading = new ObservedPropertySimplePU(false, v1, "isSeatsLoading");
    v1.__airlineCode = new ObservedPropertySimplePU("", v1, "airlineCode");
    v1.__callSign = new ObservedPropertySimplePU("", v1, "callSign");
    v1.__pilotCid = new ObservedPropertySimplePU("", v1, "pilotCid");
    v1.__departureTime = new ObservedPropertySimplePU("", v1, "departureTime");
    v1.__gate = new ObservedPropertySimplePU("", v1, "gate");
    v1.__clearanceType = new ObservedPropertySimplePU("放行", v1, "clearanceType");
    v1.__pilotPassword = new ObservedPropertySimplePU("", v1, "pilotPassword");
    v1.__isUserLoggedIn = new ObservedPropertySimplePU(false, v1, "isUserLoggedIn");
    v1.__userNickname = new ObservedPropertySimplePU("", v1, "userNickname");
    v1.__userQQ = new ObservedPropertySimplePU("", v1, "userQQ");
    v1.__pushSubToggle = new ObservedPropertySimplePU(false, v1, "pushSubToggle");
    v1.__isAuthenticating = new ObservedPropertySimplePU(false, v1, "isAuthenticating");
    v1.__showCustomAuth = new ObservedPropertySimplePU(false, v1, "showCustomAuth");
    v1.__authErrorMessage = new ObservedPropertySimplePU("", v1, "authErrorMessage");
    v1.__expandedDescriptions = new ObservedPropertyObjectPU([], v1, "expandedDescriptions");
    v1.__isRegisteredUsersExpanded = new ObservedPropertySimplePU(false, v1, "isRegisteredUsersExpanded");
    v1.__registeredPilots = new ObservedPropertyObjectPU([], v1, "registeredPilots");
    v1.__registeredControllers = new ObservedPropertyObjectPU([], v1, "registeredControllers");
    v1.__isRegisteredUsersLoading = new ObservedPropertySimplePU(false, v1, "isRegisteredUsersLoading");
    v1.__isViewRegisteredUsersSheetShow = new ObservedPropertySimplePU(false, v1, "isViewRegisteredUsersSheetShow");
    v1.__viewRegisteredUsersPilots = new ObservedPropertyObjectPU([], v1, "viewRegisteredUsersPilots");
    v1.__viewRegisteredUsersControllers = new ObservedPropertyObjectPU([], v1, "viewRegisteredUsersControllers");
    v1.__isViewRegisteredUsersLoading = new ObservedPropertySimplePU(false, v1, "isViewRegisteredUsersLoading");
    v1.__isPersonalPageShow = new ObservedPropertySimplePU(false, v1, "isPersonalPageShow");
    v1.__selectedUserInfo = new ObservedPropertyObjectPU(null, v1, "selectedUserInfo");
    v1.__alphaValue = new ObservedPropertySimplePU(1, v1, "alphaValue");
    v1.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.EXQUISITE, v1, "materialLevel");
    v1.__materialType = new ObservedPropertySimplePU(hdsMaterial.MaterialType.IMMERSIVE, v1, "materialType");
    v1.baseUrl = "https://system.ldpfly.cn/";
    v1.pendingRegistrationType = null;
    v1.__refreshButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "refreshButtonLightIntensity");
    v1.__calendarButtonLightIntensities = new ObservedPropertyObjectPU(new Map(), v1, "calendarButtonLightIntensities");
    v1.__viewUsersButtonLightIntensities = new ObservedPropertyObjectPU(new Map(), v1, "viewUsersButtonLightIntensities");
    v1.__registerButtonLightIntensities = new ObservedPropertyObjectPU(new Map(), v1, "registerButtonLightIntensities");
    v1.__rolePilotButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "rolePilotButtonLightIntensity");
    v1.__roleControllerButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "roleControllerButtonLightIntensity");
    v1.__cancelButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "cancelButtonLightIntensity");
    v1.__submitButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "submitButtonLightIntensity");
    v1.__backButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "backButtonLightIntensity");
    v1.__closeButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "closeButtonLightIntensity");
    v1.__viewCloseButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "viewCloseButtonLightIntensity");
    v1.__customAuthCancelButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "customAuthCancelButtonLightIntensity");
    v1.__customAuthVerifyButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "customAuthVerifyButtonLightIntensity");
    v1.__registrationCloseButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "registrationCloseButtonLightIntensity");
    v1.lightAnimationTimers = new Map();
    v1.setInitiallyProvidedValue(p1);
    v1.finalizeConstruction();
    return v1;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.activities !== undefined) {
      this.activities = p0.activities;
    }
    if (p0.isLoading !== undefined) {
      this.isLoading = p0.isLoading;
    }
    if (p0.isRegisterSheetShow !== undefined) {
      this.isRegisterSheetShow = p0.isRegisterSheetShow;
    }
    if (p0.selectedActivity !== undefined) {
      this.selectedActivity = p0.selectedActivity;
    }
    if (p0.isDetailLoading !== undefined) {
      this.isDetailLoading = p0.isDetailLoading;
    }
    if (p0.registrationType !== undefined) {
      this.registrationType = p0.registrationType;
    }
    if (p0.seat !== undefined) {
      this.seat = p0.seat;
    }
    if (p0.controllerCid !== undefined) {
      this.controllerCid = p0.controllerCid;
    }
    if (p0.controllerPassword !== undefined) {
      this.controllerPassword = p0.controllerPassword;
    }
    if (p0.seats !== undefined) {
      this.seats = p0.seats;
    }
    if (p0.selectedSeatIndex !== undefined) {
      this.selectedSeatIndex = p0.selectedSeatIndex;
    }
    if (p0.isSeatsLoading !== undefined) {
      this.isSeatsLoading = p0.isSeatsLoading;
    }
    if (p0.airlineCode !== undefined) {
      this.airlineCode = p0.airlineCode;
    }
    if (p0.callSign !== undefined) {
      this.callSign = p0.callSign;
    }
    if (p0.pilotCid !== undefined) {
      this.pilotCid = p0.pilotCid;
    }
    if (p0.departureTime !== undefined) {
      this.departureTime = p0.departureTime;
    }
    if (p0.gate !== undefined) {
      this.gate = p0.gate;
    }
    if (p0.clearanceType !== undefined) {
      this.clearanceType = p0.clearanceType;
    }
    if (p0.pilotPassword !== undefined) {
      this.pilotPassword = p0.pilotPassword;
    }
    if (p0.isUserLoggedIn !== undefined) {
      this.isUserLoggedIn = p0.isUserLoggedIn;
    }
    if (p0.userNickname !== undefined) {
      this.userNickname = p0.userNickname;
    }
    if (p0.userQQ !== undefined) {
      this.userQQ = p0.userQQ;
    }
    if (p0.pushSubToggle !== undefined) {
      this.pushSubToggle = p0.pushSubToggle;
    }
    if (p0.isAuthenticating !== undefined) {
      this.isAuthenticating = p0.isAuthenticating;
    }
    if (p0.showCustomAuth !== undefined) {
      this.showCustomAuth = p0.showCustomAuth;
    }
    if (p0.authErrorMessage !== undefined) {
      this.authErrorMessage = p0.authErrorMessage;
    }
    if (p0.expandedDescriptions !== undefined) {
      this.expandedDescriptions = p0.expandedDescriptions;
    }
    if (p0.isRegisteredUsersExpanded !== undefined) {
      this.isRegisteredUsersExpanded = p0.isRegisteredUsersExpanded;
    }
    if (p0.registeredPilots !== undefined) {
      this.registeredPilots = p0.registeredPilots;
    }
    if (p0.registeredControllers !== undefined) {
      this.registeredControllers = p0.registeredControllers;
    }
    if (p0.isRegisteredUsersLoading !== undefined) {
      this.isRegisteredUsersLoading = p0.isRegisteredUsersLoading;
    }
    if (p0.isViewRegisteredUsersSheetShow !== undefined) {
      this.isViewRegisteredUsersSheetShow = p0.isViewRegisteredUsersSheetShow;
    }
    if (p0.viewRegisteredUsersPilots !== undefined) {
      this.viewRegisteredUsersPilots = p0.viewRegisteredUsersPilots;
    }
    if (p0.viewRegisteredUsersControllers !== undefined) {
      this.viewRegisteredUsersControllers = p0.viewRegisteredUsersControllers;
    }
    if (p0.isViewRegisteredUsersLoading !== undefined) {
      this.isViewRegisteredUsersLoading = p0.isViewRegisteredUsersLoading;
    }
    if (p0.isPersonalPageShow !== undefined) {
      this.isPersonalPageShow = p0.isPersonalPageShow;
    }
    if (p0.selectedUserInfo !== undefined) {
      this.selectedUserInfo = p0.selectedUserInfo;
    }
    if (p0.alphaValue !== undefined) {
      this.alphaValue = p0.alphaValue;
    }
    if (p0.materialLevel !== undefined) {
      this.materialLevel = p0.materialLevel;
    }
    if (p0.materialType !== undefined) {
      this.materialType = p0.materialType;
    }
    if (p0.baseUrl !== undefined) {
      this.baseUrl = p0.baseUrl;
    }
    if (p0.pendingRegistrationType !== undefined) {
      this.pendingRegistrationType = p0.pendingRegistrationType;
    }
    if (p0.refreshButtonLightIntensity !== undefined) {
      this.refreshButtonLightIntensity = p0.refreshButtonLightIntensity;
    }
    if (p0.calendarButtonLightIntensities !== undefined) {
      this.calendarButtonLightIntensities = p0.calendarButtonLightIntensities;
    }
    if (p0.viewUsersButtonLightIntensities !== undefined) {
      this.viewUsersButtonLightIntensities = p0.viewUsersButtonLightIntensities;
    }
    if (p0.registerButtonLightIntensities !== undefined) {
      this.registerButtonLightIntensities = p0.registerButtonLightIntensities;
    }
    if (p0.rolePilotButtonLightIntensity !== undefined) {
      this.rolePilotButtonLightIntensity = p0.rolePilotButtonLightIntensity;
    }
    if (p0.roleControllerButtonLightIntensity !== undefined) {
      this.roleControllerButtonLightIntensity = p0.roleControllerButtonLightIntensity;
    }
    if (p0.cancelButtonLightIntensity !== undefined) {
      this.cancelButtonLightIntensity = p0.cancelButtonLightIntensity;
    }
    if (p0.submitButtonLightIntensity !== undefined) {
      this.submitButtonLightIntensity = p0.submitButtonLightIntensity;
    }
    if (p0.backButtonLightIntensity !== undefined) {
      this.backButtonLightIntensity = p0.backButtonLightIntensity;
    }
    if (p0.closeButtonLightIntensity !== undefined) {
      this.closeButtonLightIntensity = p0.closeButtonLightIntensity;
    }
    if (p0.viewCloseButtonLightIntensity !== undefined) {
      this.viewCloseButtonLightIntensity = p0.viewCloseButtonLightIntensity;
    }
    if (p0.customAuthCancelButtonLightIntensity !== undefined) {
      this.customAuthCancelButtonLightIntensity = p0.customAuthCancelButtonLightIntensity;
    }
    if (p0.customAuthVerifyButtonLightIntensity !== undefined) {
      this.customAuthVerifyButtonLightIntensity = p0.customAuthVerifyButtonLightIntensity;
    }
    if (p0.registrationCloseButtonLightIntensity !== undefined) {
      this.registrationCloseButtonLightIntensity = p0.registrationCloseButtonLightIntensity;
    }
    if (p0.lightAnimationTimers !== undefined) {
      this.lightAnimationTimers = p0.lightAnimationTimers;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__activities.purgeDependencyOnElmtId(p0);
    this.__isLoading.purgeDependencyOnElmtId(p0);
    this.__isRegisterSheetShow.purgeDependencyOnElmtId(p0);
    this.__selectedActivity.purgeDependencyOnElmtId(p0);
    this.__isDetailLoading.purgeDependencyOnElmtId(p0);
    this.__registrationType.purgeDependencyOnElmtId(p0);
    this.__seat.purgeDependencyOnElmtId(p0);
    this.__controllerCid.purgeDependencyOnElmtId(p0);
    this.__controllerPassword.purgeDependencyOnElmtId(p0);
    this.__seats.purgeDependencyOnElmtId(p0);
    this.__selectedSeatIndex.purgeDependencyOnElmtId(p0);
    this.__isSeatsLoading.purgeDependencyOnElmtId(p0);
    this.__airlineCode.purgeDependencyOnElmtId(p0);
    this.__callSign.purgeDependencyOnElmtId(p0);
    this.__pilotCid.purgeDependencyOnElmtId(p0);
    this.__departureTime.purgeDependencyOnElmtId(p0);
    this.__gate.purgeDependencyOnElmtId(p0);
    this.__clearanceType.purgeDependencyOnElmtId(p0);
    this.__pilotPassword.purgeDependencyOnElmtId(p0);
    this.__isUserLoggedIn.purgeDependencyOnElmtId(p0);
    this.__userNickname.purgeDependencyOnElmtId(p0);
    this.__userQQ.purgeDependencyOnElmtId(p0);
    this.__pushSubToggle.purgeDependencyOnElmtId(p0);
    this.__isAuthenticating.purgeDependencyOnElmtId(p0);
    this.__showCustomAuth.purgeDependencyOnElmtId(p0);
    this.__authErrorMessage.purgeDependencyOnElmtId(p0);
    this.__expandedDescriptions.purgeDependencyOnElmtId(p0);
    this.__isRegisteredUsersExpanded.purgeDependencyOnElmtId(p0);
    this.__registeredPilots.purgeDependencyOnElmtId(p0);
    this.__registeredControllers.purgeDependencyOnElmtId(p0);
    this.__isRegisteredUsersLoading.purgeDependencyOnElmtId(p0);
    this.__isViewRegisteredUsersSheetShow.purgeDependencyOnElmtId(p0);
    this.__viewRegisteredUsersPilots.purgeDependencyOnElmtId(p0);
    this.__viewRegisteredUsersControllers.purgeDependencyOnElmtId(p0);
    this.__isViewRegisteredUsersLoading.purgeDependencyOnElmtId(p0);
    this.__isPersonalPageShow.purgeDependencyOnElmtId(p0);
    this.__selectedUserInfo.purgeDependencyOnElmtId(p0);
    this.__alphaValue.purgeDependencyOnElmtId(p0);
    this.__materialLevel.purgeDependencyOnElmtId(p0);
    this.__materialType.purgeDependencyOnElmtId(p0);
    this.__refreshButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__calendarButtonLightIntensities.purgeDependencyOnElmtId(p0);
    this.__viewUsersButtonLightIntensities.purgeDependencyOnElmtId(p0);
    this.__registerButtonLightIntensities.purgeDependencyOnElmtId(p0);
    this.__rolePilotButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__roleControllerButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__cancelButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__submitButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__backButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__closeButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__viewCloseButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__customAuthCancelButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__customAuthVerifyButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__registrationCloseButtonLightIntensity.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__activities.aboutToBeDeleted();
    this.__isLoading.aboutToBeDeleted();
    this.__isRegisterSheetShow.aboutToBeDeleted();
    this.__selectedActivity.aboutToBeDeleted();
    this.__isDetailLoading.aboutToBeDeleted();
    this.__registrationType.aboutToBeDeleted();
    this.__seat.aboutToBeDeleted();
    this.__controllerCid.aboutToBeDeleted();
    this.__controllerPassword.aboutToBeDeleted();
    this.__seats.aboutToBeDeleted();
    this.__selectedSeatIndex.aboutToBeDeleted();
    this.__isSeatsLoading.aboutToBeDeleted();
    this.__airlineCode.aboutToBeDeleted();
    this.__callSign.aboutToBeDeleted();
    this.__pilotCid.aboutToBeDeleted();
    this.__departureTime.aboutToBeDeleted();
    this.__gate.aboutToBeDeleted();
    this.__clearanceType.aboutToBeDeleted();
    this.__pilotPassword.aboutToBeDeleted();
    this.__isUserLoggedIn.aboutToBeDeleted();
    this.__userNickname.aboutToBeDeleted();
    this.__userQQ.aboutToBeDeleted();
    this.__pushSubToggle.aboutToBeDeleted();
    this.__isAuthenticating.aboutToBeDeleted();
    this.__showCustomAuth.aboutToBeDeleted();
    this.__authErrorMessage.aboutToBeDeleted();
    this.__expandedDescriptions.aboutToBeDeleted();
    this.__isRegisteredUsersExpanded.aboutToBeDeleted();
    this.__registeredPilots.aboutToBeDeleted();
    this.__registeredControllers.aboutToBeDeleted();
    this.__isRegisteredUsersLoading.aboutToBeDeleted();
    this.__isViewRegisteredUsersSheetShow.aboutToBeDeleted();
    this.__viewRegisteredUsersPilots.aboutToBeDeleted();
    this.__viewRegisteredUsersControllers.aboutToBeDeleted();
    this.__isViewRegisteredUsersLoading.aboutToBeDeleted();
    this.__isPersonalPageShow.aboutToBeDeleted();
    this.__selectedUserInfo.aboutToBeDeleted();
    this.__alphaValue.aboutToBeDeleted();
    this.__materialLevel.aboutToBeDeleted();
    this.__materialType.aboutToBeDeleted();
    this.__refreshButtonLightIntensity.aboutToBeDeleted();
    this.__calendarButtonLightIntensities.aboutToBeDeleted();
    this.__viewUsersButtonLightIntensities.aboutToBeDeleted();
    this.__registerButtonLightIntensities.aboutToBeDeleted();
    this.__rolePilotButtonLightIntensity.aboutToBeDeleted();
    this.__roleControllerButtonLightIntensity.aboutToBeDeleted();
    this.__cancelButtonLightIntensity.aboutToBeDeleted();
    this.__submitButtonLightIntensity.aboutToBeDeleted();
    this.__backButtonLightIntensity.aboutToBeDeleted();
    this.__closeButtonLightIntensity.aboutToBeDeleted();
    this.__viewCloseButtonLightIntensity.aboutToBeDeleted();
    this.__customAuthCancelButtonLightIntensity.aboutToBeDeleted();
    this.__customAuthVerifyButtonLightIntensity.aboutToBeDeleted();
    this.__registrationCloseButtonLightIntensity.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get activities() {
    return this.__activities.get();
  }
  set activities(p0) {
    this.__activities.set(p0);
  }
  get isLoading() {
    return this.__isLoading.get();
  }
  set isLoading(p0) {
    this.__isLoading.set(p0);
  }
  get isRegisterSheetShow() {
    return this.__isRegisterSheetShow.get();
  }
  set isRegisterSheetShow(p0) {
    this.__isRegisterSheetShow.set(p0);
  }
  get selectedActivity() {
    return this.__selectedActivity.get();
  }
  set selectedActivity(p0) {
    this.__selectedActivity.set(p0);
  }
  get isDetailLoading() {
    return this.__isDetailLoading.get();
  }
  set isDetailLoading(p0) {
    this.__isDetailLoading.set(p0);
  }
  get registrationType() {
    return this.__registrationType.get();
  }
  set registrationType(p0) {
    this.__registrationType.set(p0);
  }
  get seat() {
    return this.__seat.get();
  }
  set seat(p0) {
    this.__seat.set(p0);
  }
  get controllerCid() {
    return this.__controllerCid.get();
  }
  set controllerCid(p0) {
    this.__controllerCid.set(p0);
  }
  get controllerPassword() {
    return this.__controllerPassword.get();
  }
  set controllerPassword(p0) {
    this.__controllerPassword.set(p0);
  }
  get seats() {
    return this.__seats.get();
  }
  set seats(p0) {
    this.__seats.set(p0);
  }
  get selectedSeatIndex() {
    return this.__selectedSeatIndex.get();
  }
  set selectedSeatIndex(p0) {
    this.__selectedSeatIndex.set(p0);
  }
  get isSeatsLoading() {
    return this.__isSeatsLoading.get();
  }
  set isSeatsLoading(p0) {
    this.__isSeatsLoading.set(p0);
  }
  get airlineCode() {
    return this.__airlineCode.get();
  }
  set airlineCode(p0) {
    this.__airlineCode.set(p0);
  }
  get callSign() {
    return this.__callSign.get();
  }
  set callSign(p0) {
    this.__callSign.set(p0);
  }
  get pilotCid() {
    return this.__pilotCid.get();
  }
  set pilotCid(p0) {
    this.__pilotCid.set(p0);
  }
  get departureTime() {
    return this.__departureTime.get();
  }
  set departureTime(p0) {
    this.__departureTime.set(p0);
  }
  get gate() {
    return this.__gate.get();
  }
  set gate(p0) {
    this.__gate.set(p0);
  }
  get clearanceType() {
    return this.__clearanceType.get();
  }
  set clearanceType(p0) {
    this.__clearanceType.set(p0);
  }
  get pilotPassword() {
    return this.__pilotPassword.get();
  }
  set pilotPassword(p0) {
    this.__pilotPassword.set(p0);
  }
  get isUserLoggedIn() {
    return this.__isUserLoggedIn.get();
  }
  set isUserLoggedIn(p0) {
    this.__isUserLoggedIn.set(p0);
  }
  get userNickname() {
    return this.__userNickname.get();
  }
  set userNickname(p0) {
    this.__userNickname.set(p0);
  }
  get userQQ() {
    return this.__userQQ.get();
  }
  set userQQ(p0) {
    this.__userQQ.set(p0);
  }
  get pushSubToggle() {
    return this.__pushSubToggle.get();
  }
  set pushSubToggle(p0) {
    this.__pushSubToggle.set(p0);
  }
  get isAuthenticating() {
    return this.__isAuthenticating.get();
  }
  set isAuthenticating(p0) {
    this.__isAuthenticating.set(p0);
  }
  get showCustomAuth() {
    return this.__showCustomAuth.get();
  }
  set showCustomAuth(p0) {
    this.__showCustomAuth.set(p0);
  }
  get authErrorMessage() {
    return this.__authErrorMessage.get();
  }
  set authErrorMessage(p0) {
    this.__authErrorMessage.set(p0);
  }
  get expandedDescriptions() {
    return this.__expandedDescriptions.get();
  }
  set expandedDescriptions(p0) {
    this.__expandedDescriptions.set(p0);
  }
  get isRegisteredUsersExpanded() {
    return this.__isRegisteredUsersExpanded.get();
  }
  set isRegisteredUsersExpanded(p0) {
    this.__isRegisteredUsersExpanded.set(p0);
  }
  get registeredPilots() {
    return this.__registeredPilots.get();
  }
  set registeredPilots(p0) {
    this.__registeredPilots.set(p0);
  }
  get registeredControllers() {
    return this.__registeredControllers.get();
  }
  set registeredControllers(p0) {
    this.__registeredControllers.set(p0);
  }
  get isRegisteredUsersLoading() {
    return this.__isRegisteredUsersLoading.get();
  }
  set isRegisteredUsersLoading(p0) {
    this.__isRegisteredUsersLoading.set(p0);
  }
  get isViewRegisteredUsersSheetShow() {
    return this.__isViewRegisteredUsersSheetShow.get();
  }
  set isViewRegisteredUsersSheetShow(p0) {
    this.__isViewRegisteredUsersSheetShow.set(p0);
  }
  get viewRegisteredUsersPilots() {
    return this.__viewRegisteredUsersPilots.get();
  }
  set viewRegisteredUsersPilots(p0) {
    this.__viewRegisteredUsersPilots.set(p0);
  }
  get viewRegisteredUsersControllers() {
    return this.__viewRegisteredUsersControllers.get();
  }
  set viewRegisteredUsersControllers(p0) {
    this.__viewRegisteredUsersControllers.set(p0);
  }
  get isViewRegisteredUsersLoading() {
    return this.__isViewRegisteredUsersLoading.get();
  }
  set isViewRegisteredUsersLoading(p0) {
    this.__isViewRegisteredUsersLoading.set(p0);
  }
  get isPersonalPageShow() {
    return this.__isPersonalPageShow.get();
  }
  set isPersonalPageShow(p0) {
    this.__isPersonalPageShow.set(p0);
  }
  get selectedUserInfo() {
    return this.__selectedUserInfo.get();
  }
  set selectedUserInfo(p0) {
    this.__selectedUserInfo.set(p0);
  }
  get alphaValue() {
    return this.__alphaValue.get();
  }
  set alphaValue(p0) {
    this.__alphaValue.set(p0);
  }
  get materialLevel() {
    return this.__materialLevel.get();
  }
  set materialLevel(p0) {
    this.__materialLevel.set(p0);
  }
  get materialType() {
    return this.__materialType.get();
  }
  set materialType(p0) {
    this.__materialType.set(p0);
  }
  get refreshButtonLightIntensity() {
    return this.__refreshButtonLightIntensity.get();
  }
  set refreshButtonLightIntensity(p0) {
    this.__refreshButtonLightIntensity.set(p0);
  }
  get calendarButtonLightIntensities() {
    return this.__calendarButtonLightIntensities.get();
  }
  set calendarButtonLightIntensities(p0) {
    this.__calendarButtonLightIntensities.set(p0);
  }
  get viewUsersButtonLightIntensities() {
    return this.__viewUsersButtonLightIntensities.get();
  }
  set viewUsersButtonLightIntensities(p0) {
    this.__viewUsersButtonLightIntensities.set(p0);
  }
  get registerButtonLightIntensities() {
    return this.__registerButtonLightIntensities.get();
  }
  set registerButtonLightIntensities(p0) {
    this.__registerButtonLightIntensities.set(p0);
  }
  get rolePilotButtonLightIntensity() {
    return this.__rolePilotButtonLightIntensity.get();
  }
  set rolePilotButtonLightIntensity(p0) {
    this.__rolePilotButtonLightIntensity.set(p0);
  }
  get roleControllerButtonLightIntensity() {
    return this.__roleControllerButtonLightIntensity.get();
  }
  set roleControllerButtonLightIntensity(p0) {
    this.__roleControllerButtonLightIntensity.set(p0);
  }
  get cancelButtonLightIntensity() {
    return this.__cancelButtonLightIntensity.get();
  }
  set cancelButtonLightIntensity(p0) {
    this.__cancelButtonLightIntensity.set(p0);
  }
  get submitButtonLightIntensity() {
    return this.__submitButtonLightIntensity.get();
  }
  set submitButtonLightIntensity(p0) {
    this.__submitButtonLightIntensity.set(p0);
  }
  get backButtonLightIntensity() {
    return this.__backButtonLightIntensity.get();
  }
  set backButtonLightIntensity(p0) {
    this.__backButtonLightIntensity.set(p0);
  }
  get closeButtonLightIntensity() {
    return this.__closeButtonLightIntensity.get();
  }
  set closeButtonLightIntensity(p0) {
    this.__closeButtonLightIntensity.set(p0);
  }
  get viewCloseButtonLightIntensity() {
    return this.__viewCloseButtonLightIntensity.get();
  }
  set viewCloseButtonLightIntensity(p0) {
    this.__viewCloseButtonLightIntensity.set(p0);
  }
  get customAuthCancelButtonLightIntensity() {
    return this.__customAuthCancelButtonLightIntensity.get();
  }
  set customAuthCancelButtonLightIntensity(p0) {
    this.__customAuthCancelButtonLightIntensity.set(p0);
  }
  get customAuthVerifyButtonLightIntensity() {
    return this.__customAuthVerifyButtonLightIntensity.get();
  }
  set customAuthVerifyButtonLightIntensity(p0) {
    this.__customAuthVerifyButtonLightIntensity.set(p0);
  }
  get registrationCloseButtonLightIntensity() {
    return this.__registrationCloseButtonLightIntensity.get();
  }
  set registrationCloseButtonLightIntensity(p0) {
    this.__registrationCloseButtonLightIntensity.set(p0);
  }
  static getEntryName() {
    return "ActivityList";
  }
  aboutToAppear() {
    this.materialLevel = hdsMaterial.MaterialLevel.EXQUISITE;
    this.materialType = hdsMaterial.MaterialType.IMMERSIVE;
    try {
      console.info("getSystemMaterialTypes successed, types: " + hdsMaterial.getSystemMaterialTypes() + "");
    } catch (catchAcc) {
      console.error("getSystemMaterialTypes failed, code: " + catchAcc.code + ", message: " + catchAcc.message + "");
    }
    this.fetchAllActivities();
    this.fetchSeats();
    this.checkLoginStatus();
  }
  aboutToDisappear() {
    this.lightAnimationTimers.forEach(function (p0) {
      clearInterval(p0);
    });
    this.lightAnimationTimers.clear();
  }
  async checkLoginStatus() {
    let v5;
    try {
      v5 = await dataPreferences.getPreferences(getContext(this), "AppPreferences");
      if (await v5.get("userLoggedIn", false)) {
        this.isUserLoggedIn = true;
        this.userNickname = await v5.get("userNickname", "");
        this.userQQ = await v5.get("userQQ", "");
        this.controllerCid = this.userNickname;
        this.pilotCid = this.userNickname;
      } else {
        this.isUserLoggedIn = false;
        this.userNickname = "";
        this.userQQ = "";
      }
    } catch (catchAcc) {
      console.error("检查登录状态失败:", catchAcc);
    }
    return undefined;
  }
  bindPushToken(p0) {
    let v0 /*http*/, v3;
    if (!p0) {
      return;
    }
    v0 = http.createHttp();
    v3 = AppStorage.get("push_token") || "";
    if (!v3) {
      return;
    }
    v0.request("https://system.ldpfly.cn/hmos/pushtoken.php", {
      "method": http.RequestMethod.POST,
      "header": {
        "Content-Type": "application/json",
        "Device-ID": deviceInfo.productModel || "unknown"
      },
      "extraData": JSON.stringify({
        "token": v3,
        "deviceModel": deviceInfo.marketName || "unknown",
        "callsign": p0
      })
    });
    return;
  }
  fetchAllActivities() {
    let local_1_0;
    let local_1_1 = this;
    local_1_1.isLoading = true;
    local_1_0 = http.createHttp();
    console.info("Sending request to:", "" + local_1_1.baseUrl + "/hmos/all_activities.php");
    local_1_0.request("" + local_1_1.baseUrl + "/hmos/all_activities.php", {
      "method": http.RequestMethod.GET,
      "header": {
        "Content-Type": "application/json"
      }
    }, function (p0, p1) {
      let v1;
      local_1_1.isLoading = false;
      if (p0) {
        console.error("Network error when fetching activities:", p0);
        return;
      }
      try {
        v1 = p1.result.toString();
        console.info("Response received:", v1);
        v1 = JSON.parse(v1);
        console.info("Parsed result:", v1);
        if (v1.status === "success" && v1.data) {
          local_1_1.activities = v1.data;
          console.info("Activities loaded successfully, count:", local_1_1.activities.length);
          local_1_1.activities.forEach(function (p0) {
            local_1_1.calendarButtonLightIntensities.set(p0.id, 0);
            local_1_1.viewUsersButtonLightIntensities.set(p0.id, 0);
            local_1_1.registerButtonLightIntensities.set(p0.id, 0);
          });
        } else {
          console.error("API returned error status:", v1.message);
        }
      } catch (catchAcc) {
        console.error("Error parsing response:", catchAcc);
      }
      local_1_0.destroy();
      return;
    });
  }
  fetchSeats() {
    let local_1_0;
    let local_1_1 = this;
    local_1_1.isSeatsLoading = true;
    local_1_0 = http.createHttp();
    console.info("Sending request to:", "" + local_1_1.baseUrl + "/hmos/get_seats.php");
    local_1_0.request("" + local_1_1.baseUrl + "/hmos/get_seats.php", {
      "method": http.RequestMethod.GET,
      "header": {
        "Content-Type": "application/json"
      }
    }, function (p0, p1) {
      let v1;
      local_1_1.isSeatsLoading = false;
      if (p0) {
        console.error("Network error when fetching seats:", p0);
        promptAction.showToast({
          "message": "获取席位信息失败",
          "duration": 2000
        });
        return;
      }
      try {
        v1 = p1.result.toString();
        console.info("Seats response received:", v1);
        v1 = JSON.parse(v1);
        console.info("Parsed seats result:", v1);
        if (v1.status === "success" && v1.data) {
          local_1_1.seats = v1.data;
          console.info("Seats loaded successfully, count:", local_1_1.seats.length);
        } else {
          console.error("API returned error status for seats:", v1.message);
          promptAction.showToast({
            "message": v1.message || "获取席位信息失败",
            "duration": 2000
          });
        }
      } catch (catchAcc) {
        console.error("Error parsing seats response:", catchAcc);
        promptAction.showToast({
          "message": "解析席位信息失败",
          "duration": 2000
        });
      }
      local_1_0.destroy();
      return;
    });
  }
  fetchActivityDetail(p0) {
    let local_1_1;
    let local_1_2 = this;
    let local_1_0 = p0;
    local_1_2.isDetailLoading = true;
    local_1_1 = http.createHttp();
    console.info("Sending detail request to:", "" + local_1_2.baseUrl + "/hmos/activity_detail.php?id=" + local_1_0 + "");
    local_1_1.request("" + local_1_2.baseUrl + "/hmos/activity_detail.php?id=" + local_1_0 + "", {
      "method": http.RequestMethod.GET,
      "header": {
        "Content-Type": "application/json"
      }
    }, function (p0, p1) {
      let v1, acc;
      local_1_2.isDetailLoading = false;
      if (p0) {
        console.error("Network error when fetching activity detail:", p0);
        promptAction.showToast({
          "message": "获取活动详情失败",
          "duration": 2000
        });
        return;
      }
      try {
        v1 = p1.result.toString();
        console.info("Detail response received:", v1);
        acc = JSON.parse(v1);
        if (acc.status === "success" && acc.data) {
          local_1_2.selectedActivity = acc.data;
          local_1_2.fetchRegisteredUsers(local_1_0);
          console.info("Activity detail loaded successfully");
        } else {
          console.error("API returned error status:", acc.message);
          promptAction.showToast({
            "message": acc.message || "活动不存在",
            "duration": 2000
          });
        }
      } catch (catchAcc) {
        console.error("Error parsing detail response:", catchAcc);
        promptAction.showToast({
          "message": "解析活动详情失败",
          "duration": 2000
        });
      }
      local_1_1.destroy();
      return;
    });
  }
  fetchRegisteredUsers(p0) {
    let local_1_0;
    let local_1_2 = this;
    let local_1_1 = p0;
    local_1_2.isRegisteredUsersLoading = true;
    local_1_0 = http.createHttp();
    console.info("Sending registered pilots request to:", "" + local_1_2.baseUrl + "/hmos/get_registered_pilots.php?activity_id=" + local_1_1 + "");
    local_1_0.request("" + local_1_2.baseUrl + "/hmos/get_registered_pilots.php?activity_id=" + local_1_1 + "", {
      "method": http.RequestMethod.GET,
      "header": {
        "Content-Type": "application/json"
      }
    }, function (p0, p1) {
      let v1 /*controllerHttpRequest*/;
      let local_2_0;
      if (p0) {
        console.error("Network error when fetching registered pilots:", p0);
      } else {
        try {
          v1 = p1.result.toString();
          console.info("Registered pilots response received:", v1);
          v1 = JSON.parse(v1);
          if (Array.isArray(v1)) {
            local_1_2.registeredPilots = v1;
            console.info("Registered pilots loaded successfully, count:", local_1_2.registeredPilots.length);
          }
        } catch (catchAcc) {
          console.error("Error parsing registered pilots response:", catchAcc);
        }
      }
      local_1_0.destroy();
      local_2_0 = http.createHttp();
      console.info("Sending registered controllers request to:", "" + local_1_2.baseUrl + "/hmos/get_registered_controllers.php?activity_id=" + local_1_1 + "");
      local_2_0.request("" + local_1_2.baseUrl + "/hmos/get_registered_controllers.php?activity_id=" + local_1_1 + "", {
        "method": http.RequestMethod.GET,
        "header": {
          "Content-Type": "application/json"
        }
      }, function (p0, p1) {
        let v1;
        local_1_2.isRegisteredUsersLoading = false;
        if (p0) {
          console.error("Network error when fetching registered controllers:", p0);
          promptAction.showToast({
            "message": "获取已注册用户信息失败",
            "duration": 2000
          });
          return;
        }
        try {
          v1 = p1.result.toString();
          console.info("Registered controllers response received:", v1);
          v1 = JSON.parse(v1);
          if (Array.isArray(v1)) {
            local_1_2.registeredControllers = v1;
            console.info("Registered controllers loaded successfully, count:", local_1_2.registeredControllers.length);
          }
        } catch (catchAcc) {
          console.error("Error parsing registered controllers response:", catchAcc);
          promptAction.showToast({
            "message": "解析已注册用户信息失败",
            "duration": 2000
          });
        }
        local_2_0.destroy();
        return;
      });
    });
  }
  fetchViewRegisteredUsers(p0) {
    let local_1_0;
    let local_1_2 = this;
    let local_1_1 = p0;
    local_1_2.isViewRegisteredUsersLoading = true;
    local_1_0 = http.createHttp();
    console.info("Sending view registered pilots request to:", "" + local_1_2.baseUrl + "/hmos/get_registered_pilots.php?activity_id=" + local_1_1 + "");
    local_1_0.request("" + local_1_2.baseUrl + "/hmos/get_registered_pilots.php?activity_id=" + local_1_1 + "", {
      "method": http.RequestMethod.GET,
      "header": {
        "Content-Type": "application/json"
      }
    }, function (p0, p1) {
      let v1 /*controllerHttpRequest*/;
      let local_2_0;
      if (p0) {
        console.error("Network error when fetching view registered pilots:", p0);
      } else {
        try {
          v1 = p1.result.toString();
          console.info("View registered pilots response received:", v1);
          v1 = JSON.parse(v1);
          if (Array.isArray(v1)) {
            local_1_2.viewRegisteredUsersPilots = v1;
            console.info("View registered pilots loaded successfully, count:", local_1_2.viewRegisteredUsersPilots.length);
          }
        } catch (catchAcc) {
          console.error("Error parsing view registered pilots response:", catchAcc);
        }
      }
      local_1_0.destroy();
      local_2_0 = http.createHttp();
      console.info("Sending view registered controllers request to:", "" + local_1_2.baseUrl + "/hmos/get_registered_controllers.php?activity_id=" + local_1_1 + "");
      local_2_0.request("" + local_1_2.baseUrl + "/hmos/get_registered_controllers.php?activity_id=" + local_1_1 + "", {
        "method": http.RequestMethod.GET,
        "header": {
          "Content-Type": "application/json"
        }
      }, function (p0, p1) {
        let v1;
        local_1_2.isViewRegisteredUsersLoading = false;
        if (p0) {
          console.error("Network error when fetching view registered controllers:", p0);
          promptAction.showToast({
            "message": "获取已注册用户信息失败",
            "duration": 2000
          });
          return;
        }
        try {
          v1 = p1.result.toString();
          console.info("View registered controllers response received:", v1);
          v1 = JSON.parse(v1);
          if (Array.isArray(v1)) {
            local_1_2.viewRegisteredUsersControllers = v1;
            console.info("View registered controllers loaded successfully, count:", local_1_2.viewRegisteredUsersControllers.length);
          }
        } catch (catchAcc) {
          console.error("Error parsing view registered controllers response:", catchAcc);
          promptAction.showToast({
            "message": "解析已注册用户信息失败",
            "duration": 2000
          });
        }
        local_2_0.destroy();
        return;
      });
    });
  }
  buildPosterUrl(p0) {
    return p0.poster_url ? "" + this.baseUrl + "" + p0.poster_url + "" : "" + this.baseUrl + "/activityimg/activity_" + p0.id + ".png";
  }
  async checkDuplicateEvent(p0) {
    let v4 /*appCalendar*/;
    if (!appCalendar) {
      return false;
    }
    try {
      v4 = new Date(p0.time.split(" - ")[0].replace(" ", "T")).getTime();
      return (await appCalendar.getEvents({
        "title": p0.title,
        "startTime": v4 - 24 * 60 * 60 * 1000,
        "endTime": v4 + 24 * 60 * 60 * 1000
      })).length > 0;
    } catch (catchAcc) {
      console.error("检查重复事件时出错:", catchAcc);
      return false;
    }
  }
  async addActivityToCalendarWithConfirmation(p0) {
    let v4;
    let local_1_1 = this;
    let local_1_0 = p0;
    if (!appCalendar) {
      if (!(await ensureCalendarReady(getContext(local_1_1)))) {
        promptAction.showToast({
          "message": "需要日历权限才能添加活动",
          "duration": 2000
        });
        return undefined;
      }
    }
    if (await local_1_1.checkDuplicateEvent(local_1_0)) {
      v4 = {
        "title": "重复事件提醒",
        "message": "日历中已存在相似的活动事件，是否仍要添加？",
        "buttons": [{
          "text": "取消",
          "color": {
            "id": 125830982,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          }
        }, {
          "text": "确认添加",
          "color": {
            "id": 16777270,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          }
        }]
      };
      promptAction.showDialog(v4).then(function (p0) {
        if (p0.index === 1) {
          local_1_1.addActivityToCalendar(local_1_0);
        }
      });
    } else {
      promptAction.showDialog({
        "title": "添加到日历",
        "message": "确定要将\"" + local_1_0.title + "\"添加到日历吗？",
        "buttons": [{
          "text": "取消",
          "color": {
            "id": 125830982,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          }
        }, {
          "text": "确认",
          "color": {
            "id": 16777270,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          }
        }]
      }).then(function (p0) {
        if (p0.index === 1) {
          local_1_1.addActivityToCalendar(local_1_0);
        }
      });
    }
    return undefined;
  }
  addActivityToCalendar(p0) {
    let v1 /*appCalendar*/, v2, acc;
    if (!appCalendar) {
      promptAction.showToast({
        "message": "日历服务不可用，请检查权限设置",
        "duration": 2000
      });
      return;
    }
    try {
      v2 = p0.time.split(" - ");
      v1 = v2.length > 1 ? v2[1] : v2[0];
      v2 = new Date(v2[0].replace(" ", "T")).getTime();
      v1 = v1.replace(" ", "T");
      v1 = new Date(v1).getTime();
      if (isNaN(v1)) {
        v1 = v2 + 2 * 60 * 60 * 1000;
      }
      acc = appCalendar.addEvent({
        "title": p0.title,
        "description": "起飞机场: " + p0.departure_icao + " (" + p0.departure_name + ")\n" + ("降落机场: " + p0.arrival_icao + " (" + p0.arrival_name + ")\n") + ("航路信息: " + p0.route_info + "\n") + ("活动描述: " + p0.description + ""),
        "type": calendarManager.EventType.NORMAL,
        "startTime": v2,
        "endTime": v1,
        "reminderTime": [30, 10]
      }).then(function (p0) {
        console.info("Succeeded in adding event, id -> " + p0 + "");
        promptAction.showToast({
          "message": "活动已添加到日历",
          "duration": 2000
        });
      });
      acc.catch(function (p0) {
        console.error("Failed to addEvent. Code: " + p0.code + ", message: " + p0.message + "");
        promptAction.showToast({
          "message": "添加日历失败: " + p0.message,
          "duration": 2000
        });
      });
    } catch (catchAcc) {
      console.error("Error parsing activity time:", catchAcc);
      promptAction.showToast({
        "message": "时间格式解析失败",
        "duration": 2000
      });
    }
    return;
  }
  isActivityRegistrable(p0) {
    let v1, acc;
    try {
      v1 = new Date(p0.time.split(" - ")[0].replace(" ", "T")).getTime();
      acc = new Date().getTime();
      if (v1 < acc) {
        return false;
      }
      if (v1 - acc < 10 * 60 * 1000) {
        return false;
      }
      return true;
    } catch (catchAcc) {
      console.error("Error checking activity registration status:", catchAcc);
      return true;
    }
  }
  showRegistration(p0, p1) {
    if (p1) {
      if (!this.isActivityRegistrable(p1)) {
        if (new Date(p1.time.split(" - ")[0].replace(" ", "T")).getTime() < new Date().getTime()) {
          promptAction.showToast({
            "message": "历史活动不可报名",
            "duration": 2000
          });
        } else {
          promptAction.showToast({
            "message": "活动开始前10分钟内不可报名",
            "duration": 2000
          });
        }
        return;
      }
    }
    this.selectedActivity = null;
    this.registrationType = null;
    if (p1) {
      this.fetchActivityDetail(p1.id);
    }
    if (p0) {
      this.registrationType = p0;
    }
    this.isRegisterSheetShow = true;
    this.authErrorMessage = "";
  }
  showViewRegisteredUsers(p0) {
    this.fetchViewRegisteredUsers(p0.id);
    this.isViewRegisteredUsersSheetShow = true;
  }
  showPersonalPage(p0) {
    let v0;
    let local_1_0 = this;
    local_1_0.selectedUserInfo = p0;
    v0 = local_1_0.getUIContext();
    if (v0 != null) {
      v0.animateTo({
        "duration": 350,
        "curve": Curve.Friction
      }, function () {
        local_1_0.isPersonalPageShow = true;
        local_1_0.alphaValue = 0;
      });
    }
  }
  closePersonalPage() {
    let v0;
    let local_1_0 = this;
    v0 = local_1_0.getUIContext();
    if (v0 != null) {
      v0.animateTo({
        "duration": 350,
        "curve": Curve.Friction
      }, function () {
        local_1_0.isPersonalPageShow = false;
        local_1_0.alphaValue = 1;
      });
    }
  }
  backToRoleSelection() {
    this.registrationType = null;
    this.clearPasswordFields();
  }
  clearPasswordFields() {
    this.controllerPassword = "";
    this.pilotPassword = "";
    this.authErrorMessage = "";
  }
  startBiometricAuth(p0) {
    let v1, v2 /*userAuth*/, v3 /*userAuth*/, v4 /*cryptoFramework*/, v5;
    let local_1_1 = this;
    let local_1_0 = p0;
    try {
      v2 = 0;
      v4 = cryptoFramework.createRandom();
      for (v5 = null; v2 < 3; v2 += 1) {
        if (v4 == null) {
          v5 = undefined;
        } else {
          v5 = v4.generateRandomSync(16)?.data;
        }
        if (v5) {
          break;
        }
      }
      if (!v5) {
        local_1_1.showCustomAuth = true;
        local_1_1.pendingRegistrationType = local_1_0;
        local_1_1.clearPasswordFields();
        return;
      }
      v1 = userAuth.getUserAuthInstance({
        "challenge": v5,
        "authType": [userAuth.UserAuthType.FACE, userAuth.UserAuthType.FINGERPRINT],
        "authTrustLevel": userAuth.AuthTrustLevel.ATL3
      }, {
        "title": "请验证身份",
        "navigationButtonText": "使用密码"
      });
      console.info("get userAuth instance success");
      v1.on("result", {
        "onResult": function (p0) {
          console.info("userAuthInstance callback result = " + JSON.stringify(p0) + "");
          if (p0.result == 12500011) {
            local_1_1.showCustomAuth = true;
            local_1_1.isAuthenticating = false;
            local_1_1.pendingRegistrationType = local_1_0;
            local_1_1.authErrorMessage = "";
          } else if (p0.result == 12500000) {
            local_1_1.pendingRegistrationType = local_1_0;
            local_1_1.isAuthenticating = false;
            local_1_1.executeRegistration();
          } else {
            promptAction.showToast({
              "message": "身份验证失败",
              "duration": 2000
            });
            local_1_1.isAuthenticating = false;
          }
        }
      });
      console.info("auth on success");
      v1.start();
      console.info("auth start success");
      local_1_1.isAuthenticating = true;
    } catch (catchAcc) {
      v3 = "auth catch error. Code is " + catchAcc?.code + ", message is ";
      console.error(v3 + catchAcc?.message + "");
      local_1_1.showCustomAuth = true;
      local_1_1.pendingRegistrationType = local_1_0;
    }
  }
  executeRegistration() {
    if (this.pendingRegistrationType === "controller") {
      this.submitControllerRegistration();
    } else if (this.pendingRegistrationType === "pilot") {
      this.submitPilotRegistration();
    }
    this.pendingRegistrationType = null;
    this.showCustomAuth = false;
    this.authErrorMessage = "";
  }
  submitControllerRegistration() {
    let v0 /*promptAction*/, v5;
    let local_1_0;
    let local_1_1 = this;
    v0 = local_1_1.isUserLoggedIn ? local_1_1.userNickname : local_1_1.controllerCid;
    if (local_1_1.selectedSeatIndex === -1) {
      promptAction.showToast({
        "message": "请选择席位",
        "duration": 2000
      });
      return;
    }
    if (!local_1_1.isUserLoggedIn) {
      if (!v0) {
        promptAction.showToast({
          "message": "请输入CID",
          "duration": 2000
        });
        return;
      }
    }
    if (!new RegExp("^\\d{4}$").test(v0)) {
      promptAction.showToast({
        "message": "CID必须为4位数字",
        "duration": 2000
      });
      return;
    }
    if (!local_1_1.isUserLoggedIn) {
      if (!local_1_1.controllerPassword || local_1_1.controllerPassword.trim() === "") {
        promptAction.showToast({
          "message": "请输入密码",
          "duration": 2000
        });
        return;
      }
    }
    if (local_1_1.selectedActivity) {
      if (!local_1_1.isActivityRegistrable(local_1_1.selectedActivity)) {
        if (new Date(local_1_1.selectedActivity.time.split(" - ")[0].replace(" ", "T")).getTime() < new Date().getTime()) {
          promptAction.showToast({
            "message": "历史活动不可报名",
            "duration": 2000
          });
        } else {
          promptAction.showToast({
            "message": "活动开始前10分钟内不可报名",
            "duration": 2000
          });
        }
        return;
      }
    }
    local_1_0 = http.createHttp();
    v5 = {
      "method": http.RequestMethod.POST,
      "header": {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      "extraData": null
    };
    v0 = "seat=" + encodeURIComponent(local_1_1.seat) + "&cid=" + encodeURIComponent(v0) + "&password=" + encodeURIComponent(local_1_1.controllerPassword || "") + "&activity_id=";
    v5.extraData = v0 + encodeURIComponent((local_1_1.selectedActivity === null || local_1_1.selectedActivity === undefined ? undefined : local_1_1.selectedActivity.id) || "") + "";
    local_1_0.request("" + local_1_1.baseUrl + "/hmos/controller_register.php", v5, function (p0, p1) {
      let v1 /*promptAction*/;
      if (p0) {
        console.error("Network error when registering as controller:", p0);
        promptAction.showToast({
          "message": "网络错误，报名失败",
          "duration": 2000
        });
        return;
      }
      try {
        v1 = JSON.parse(p1.result.toString());
        if (v1.success) {
          promptAction.showToast({
            "message": "管制员报名成功！",
            "duration": 1500
          });
          if (local_1_1.pushSubToggle) {
            v1 = promptAction.showDialog({
              "title": "订阅活动提醒",
              "message": "是否订阅该活动的推送提醒？将在活动开始前1小时和10分钟发送通知",
              "buttons": [{
                "text": "不订阅",
                "color": "#666666"
              }, {
                "text": "订阅",
                "color": "#6C9BCF"
              }]
            });
            v1.then(function (p0) {
              if (p0.index === 1) {
                local_1_1.bindPushToken(local_1_1.controllerCid || local_1_1.userNickname);
              }
            });
          }
          local_1_1.pushSubToggle = false;
          local_1_1.isRegisterSheetShow = false;
          local_1_1.seat = "";
          local_1_1.controllerCid = "";
          local_1_1.controllerPassword = "";
          local_1_1.selectedSeatIndex = -1;
          local_1_1.registrationType = null;
          local_1_1.showCustomAuth = false;
          local_1_1.authErrorMessage = "";
          local_1_1.selectedActivity = null;
        } else {
          local_1_1.authErrorMessage = v1.message || "报名失败";
          promptAction.showToast({
            "message": v1.message || "报名失败",
            "duration": 2000
          });
        }
      } catch (catchAcc) {
        console.error("Error parsing controller registration response:", catchAcc);
        promptAction.showToast({
          "message": "解析响应失败",
          "duration": 2000
        });
      }
      local_1_0.destroy();
      return;
    });
    return;
  }
  submitPilotRegistration() {
    let v0 /*promptAction*/, v5;
    let local_1_0;
    let local_1_1 = this;
    v0 = local_1_1.isUserLoggedIn ? local_1_1.userNickname : local_1_1.pilotCid;
    if (!local_1_1.airlineCode) {
      promptAction.showToast({
        "message": "请输入航司三字码",
        "duration": 2000
      });
      return;
    }
    if (!local_1_1.callSign) {
      promptAction.showToast({
        "message": "请输入呼号",
        "duration": 2000
      });
      return;
    }
    if (!local_1_1.isUserLoggedIn) {
      if (!v0) {
        promptAction.showToast({
          "message": "请输入CID",
          "duration": 2000
        });
        return;
      }
    }
    if (!local_1_1.departureTime) {
      promptAction.showToast({
        "message": "请输入起飞时间",
        "duration": 2000
      });
      return;
    }
    if (!local_1_1.gate) {
      promptAction.showToast({
        "message": "请输入停机位",
        "duration": 2000
      });
      return;
    }
    if (!new RegExp("^\\d{4}$").test(v0)) {
      promptAction.showToast({
        "message": "CID必须为4位数字",
        "duration": 2000
      });
      return;
    }
    if (!local_1_1.isUserLoggedIn) {
      if (!local_1_1.pilotPassword || local_1_1.pilotPassword.trim() === "") {
        promptAction.showToast({
          "message": "请输入密码",
          "duration": 2000
        });
        return;
      }
    }
    if (local_1_1.selectedActivity) {
      if (!local_1_1.isActivityRegistrable(local_1_1.selectedActivity)) {
        if (new Date(local_1_1.selectedActivity.time.split(" - ")[0].replace(" ", "T")).getTime() < new Date().getTime()) {
          promptAction.showToast({
            "message": "历史活动不可报名",
            "duration": 2000
          });
        } else {
          promptAction.showToast({
            "message": "活动开始前10分钟内不可报名",
            "duration": 2000
          });
        }
        return;
      }
    }
    local_1_0 = http.createHttp();
    v5 = {
      "method": http.RequestMethod.POST,
      "header": {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      "extraData": null
    };
    v0 = "airlineCode=" + encodeURIComponent(local_1_1.airlineCode) + "&callSign=" + encodeURIComponent(local_1_1.callSign) + "&cid=" + encodeURIComponent(v0) + "&departureTime=" + encodeURIComponent(local_1_1.departureTime) + "&gate=" + encodeURIComponent(local_1_1.gate) + "&clearanceType=" + encodeURIComponent(local_1_1.clearanceType) + "&password=" + encodeURIComponent(local_1_1.pilotPassword || "") + "&activity_id=";
    v5.extraData = v0 + encodeURIComponent((local_1_1.selectedActivity === null || local_1_1.selectedActivity === undefined ? undefined : local_1_1.selectedActivity.id) || "") + "";
    local_1_0.request("" + local_1_1.baseUrl + "/hmos/pilot_register.php", v5, function (p0, p1) {
      let v1 /*promptAction*/;
      if (p0) {
        console.error("Network error when registering as pilot:", p0);
        promptAction.showToast({
          "message": "网络错误，报名失败",
          "duration": 2000
        });
        return;
      }
      try {
        v1 = JSON.parse(p1.result.toString());
        if (v1.success) {
          promptAction.showToast({
            "message": "飞行员报名成功！",
            "duration": 1500
          });
          if (local_1_1.pushSubToggle) {
            v1 = promptAction.showDialog({
              "title": "订阅活动提醒",
              "message": "是否订阅该活动的推送提醒？将在活动开始前1小时和10分钟发送通知",
              "buttons": [{
                "text": "不订阅",
                "color": "#666666"
              }, {
                "text": "订阅",
                "color": "#6C9BCF"
              }]
            });
            v1.then(function (p0) {
              if (p0.index === 1) {
                local_1_1.bindPushToken(local_1_1.pilotCid);
              }
            });
          }
          local_1_1.pushSubToggle = false;
          local_1_1.isRegisterSheetShow = false;
          local_1_1.airlineCode = "";
          local_1_1.callSign = "";
          local_1_1.pilotCid = "";
          local_1_1.departureTime = "";
          local_1_1.gate = "";
          local_1_1.clearanceType = "放行";
          local_1_1.pilotPassword = "";
          local_1_1.registrationType = null;
          local_1_1.showCustomAuth = false;
          local_1_1.authErrorMessage = "";
          local_1_1.selectedActivity = null;
        } else {
          local_1_1.authErrorMessage = v1.message || "报名失败";
          promptAction.showToast({
            "message": v1.message || "报名失败",
            "duration": 2000
          });
        }
      } catch (catchAcc) {
        console.error("Error parsing pilot registration response:", catchAcc);
        promptAction.showToast({
          "message": "解析响应失败",
          "duration": 2000
        });
      }
      local_1_0.destroy();
      return;
    });
    return;
  }
  ControllerRegistrationForm(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding(20);
      Column.backgroundColor({
        "id": 125831004,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("管制员报名");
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
        "bottom": 20
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("选择席位");
      Text.fontSize(14);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Start);
      Text.width("90%");
      Text.margin({
        "bottom": 5
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isSeatsLoading) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            LoadingProgress.create();
            LoadingProgress.width(20);
            LoadingProgress.height(20);
            LoadingProgress.margin({
              "bottom": 10
            });
          }, LoadingProgress);
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Select.create(local_1_0.seats.map(function (p0) {
              return {
                "text": p0.seat_name,
                "value": p0.id
              };
            }));
            Select.width("90%");
            Select.onSelect(function (p0) {
              local_1_0.selectedSeatIndex = p0;
              if (p0 >= 0 && p0 < local_1_0.seats.length) {
                local_1_0.seat = local_1_0.seats[p0].id;
              }
            });
            Select.margin({
              "bottom": 10
            });
          }, Select);
          Select.pop();
        });
      }
    }, If);
    If.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (!local_1_0.isUserLoggedIn) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            TextInput.create({
              "placeholder": "CID (4位数字)"
            });
            TextInput.placeholderColor({
              "id": 125830984,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            TextInput.onChange(function (p0) {
              local_1_0.controllerCid = p0;
            });
            TextInput.width("90%");
            TextInput.margin({
              "bottom": 10
            });
          }, TextInput);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            TextInput.create({
              "placeholder": "密码"
            });
            TextInput.placeholderColor({
              "id": 125830984,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            TextInput.type(InputType.Password);
            TextInput.onChange(function (p0) {
              local_1_0.controllerPassword = p0;
            });
            TextInput.width("90%");
            TextInput.margin({
              "bottom": 20
            });
          }, TextInput);
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.margin({
              "bottom": 20
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("已登录账户: " + local_1_0.userNickname + "");
            Text.fontSize(14);
            Text.fontColor({
              "id": 125829186,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          Column.pop();
        });
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("90%");
      Row.margin({
        "bottom": 16
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Toggle.create({
        "type": ToggleType.Switch,
        "isOn": false
      });
      Toggle.onChange(function (p0) {
        local_1_0.pushSubToggle = p0;
      });
      Toggle.selectedColor("#6C9BCF");
    }, Toggle);
    Toggle.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("订阅活动推送提醒（活动前1小时和10分钟通知）");
      Text.fontSize(13);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.margin({
        "left": 8
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("90%");
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("返回");
      Button.layoutWeight(1);
      Button.margin({
        "right": 5
      });
      Button.backgroundColor({
        "id": 125831008,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.onClick(function () {
        local_1_0.backToRoleSelection();
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity("backButton", 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity("backButton", 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.backButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("取消");
      Button.layoutWeight(1);
      Button.margin({
        "left": 5,
        "right": 5
      });
      Button.backgroundColor({
        "id": 125831008,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.onClick(function () {
        local_1_0.isRegisterSheetShow = false;
        local_1_0.registrationType = null;
        local_1_0.showCustomAuth = false;
        local_1_0.authErrorMessage = "";
        local_1_0.clearPasswordFields();
        local_1_0.resetControllerForm();
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity("cancelButton", 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity("cancelButton", 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.cancelButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("提交");
      Button.layoutWeight(1);
      Button.margin({
        "left": 5
      });
      Button.backgroundColor({
        "id": 16777270,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 16777264,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.onClick(function () {
        local_1_0.startBiometricAuth("controller");
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity("submitControllerButton", 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity("submitControllerButton", 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.submitButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    Row.pop();
    Column.pop();
  }
  PilotRegistrationForm(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding(20);
      Column.backgroundColor({
        "id": 125831004,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("飞行员报名");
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
        "bottom": 20
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": "航司三字码 (例如: CCA)"
      });
      TextInput.placeholderColor({
        "id": 125830984,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      TextInput.onChange(function (p0) {
        local_1_0.airlineCode = p0;
      });
      TextInput.width("90%");
      TextInput.margin({
        "bottom": 10
      });
    }, TextInput);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": "呼号 (例如: CCA1234)"
      });
      TextInput.placeholderColor({
        "id": 125830984,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      TextInput.onChange(function (p0) {
        local_1_0.callSign = p0;
      });
      TextInput.width("90%");
      TextInput.margin({
        "bottom": 10
      });
    }, TextInput);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (!local_1_0.isUserLoggedIn) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            TextInput.create({
              "placeholder": "CID (4位数字)"
            });
            TextInput.placeholderColor({
              "id": 125830984,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            TextInput.onChange(function (p0) {
              local_1_0.pilotCid = p0;
            });
            TextInput.width("90%");
            TextInput.margin({
              "bottom": 10
            });
          }, TextInput);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            TextInput.create({
              "placeholder": "密码"
            });
            TextInput.placeholderColor({
              "id": 125830984,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            TextInput.type(InputType.Password);
            TextInput.onChange(function (p0) {
              local_1_0.pilotPassword = p0;
            });
            TextInput.width("90%");
            TextInput.margin({
              "bottom": 10
            });
          }, TextInput);
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.margin({
              "bottom": 10
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("已登录账户: " + local_1_0.userNickname + "");
            Text.fontSize(14);
            Text.fontColor({
              "id": 125829186,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          Column.pop();
        });
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": "起飞时间 (HH:MM)"
      });
      TextInput.placeholderColor({
        "id": 125830984,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      TextInput.onChange(function (p0) {
        local_1_0.departureTime = p0;
      });
      TextInput.width("90%");
      TextInput.margin({
        "bottom": 10
      });
    }, TextInput);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": "停机位"
      });
      TextInput.placeholderColor({
        "id": 125830984,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      TextInput.onChange(function (p0) {
        local_1_0.gate = p0;
      });
      TextInput.width("90%");
      TextInput.margin({
        "bottom": 10
      });
    }, TextInput);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": "放行方式"
      });
      TextInput.placeholderColor({
        "id": 125830984,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      TextInput.onChange(function (p0) {
        local_1_0.clearanceType = p0;
      });
      TextInput.width("90%");
      TextInput.margin({
        "bottom": 10
      });
    }, TextInput);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("90%");
      Row.margin({
        "bottom": 16
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Toggle.create({
        "type": ToggleType.Switch,
        "isOn": false
      });
      Toggle.onChange(function (p0) {
        local_1_0.pushSubToggle = p0;
      });
      Toggle.selectedColor("#6C9BCF");
    }, Toggle);
    Toggle.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("订阅活动推送提醒（活动前1小时和10分钟通知）");
      Text.fontSize(13);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.margin({
        "left": 8
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("90%");
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("返回");
      Button.layoutWeight(1);
      Button.margin({
        "right": 5
      });
      Button.backgroundColor({
        "id": 125831008,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.onClick(function () {
        local_1_0.backToRoleSelection();
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity("backButton", 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity("backButton", 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.backButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("取消");
      Button.layoutWeight(1);
      Button.margin({
        "left": 5,
        "right": 5
      });
      Button.backgroundColor({
        "id": 125831008,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.onClick(function () {
        local_1_0.isRegisterSheetShow = false;
        local_1_0.registrationType = null;
        local_1_0.showCustomAuth = false;
        local_1_0.authErrorMessage = "";
        local_1_0.clearPasswordFields();
        local_1_0.resetPilotForm();
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity("cancelButton", 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity("cancelButton", 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.cancelButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("提交");
      Button.layoutWeight(1);
      Button.margin({
        "left": 5
      });
      Button.backgroundColor({
        "id": 16777270,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 16777264,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.onClick(function () {
        local_1_0.startBiometricAuth("pilot");
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity("submitPilotButton", 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity("submitPilotButton", 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.submitButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    Row.pop();
    Column.pop();
  }
  resetControllerForm() {
    this.seat = "";
    this.controllerCid = "";
    this.controllerPassword = "";
    this.selectedSeatIndex = -1;
    this.pushSubToggle = false;
  }
  resetPilotForm() {
    this.airlineCode = "";
    this.callSign = "";
    this.pilotCid = "";
    this.departureTime = "";
    this.gate = "";
    this.clearanceType = "放行";
    this.pilotPassword = "";
    this.pushSubToggle = false;
  }
  CustomAuthForm(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding(20);
      Column.backgroundColor({
        "id": 125831004,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("身份验证");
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
        "bottom": 20
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("请输入LDP FLY ADS密码以验证身份");
      Text.fontSize(16);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.margin({
        "bottom": 10
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.authErrorMessage) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.authErrorMessage);
            Text.fontSize(14);
            Text.fontColor({
              "id": 16777272,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.margin({
              "bottom": 10
            });
          }, Text);
          Text.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": "密码"
      });
      TextInput.placeholderColor({
        "id": 125830984,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      TextInput.type(InputType.Password);
      TextInput.onChange(function (p0) {
        if (local_1_0.pendingRegistrationType === "controller") {
          local_1_0.controllerPassword = p0;
        } else if (local_1_0.pendingRegistrationType === "pilot") {
          local_1_0.pilotPassword = p0;
        }
        if (local_1_0.authErrorMessage) {
          local_1_0.authErrorMessage = "";
        }
      });
      TextInput.width("90%");
      TextInput.margin({
        "bottom": 20
      });
    }, TextInput);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("90%");
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("取消");
      Button.layoutWeight(1);
      Button.margin({
        "right": 5
      });
      Button.backgroundColor({
        "id": 125831008,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.onClick(function () {
        local_1_0.showCustomAuth = false;
        local_1_0.pendingRegistrationType = null;
        local_1_0.authErrorMessage = "";
        local_1_0.clearPasswordFields();
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity("customAuthCancel", 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity("customAuthCancel", 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.customAuthCancelButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("验证");
      Button.layoutWeight(1);
      Button.margin({
        "left": 5
      });
      Button.backgroundColor({
        "id": 16777270,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 16777264,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.onClick(function () {
        local_1_0.executeRegistration();
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity("customAuthVerify", 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity("customAuthVerify", 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.customAuthVerifyButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    Row.pop();
    Column.pop();
  }
  RegistrationSelectionSheet(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.padding(20);
      Column.backgroundColor({
        "id": 125831004,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("请选择报名身份");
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
        "bottom": 30
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("90%");
      Row.margin({
        "bottom": 20
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("飞行员");
      Button.layoutWeight(1);
      Button.margin({
        "right": 5
      });
      Button.backgroundColor({
        "id": 125831008,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.onClick(function () {
        local_1_0.registrationType = "pilot";
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity("rolePilot", 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity("rolePilot", 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.rolePilotButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("ATC/管制员");
      Button.layoutWeight(1);
      Button.margin({
        "left": 5
      });
      Button.backgroundColor({
        "id": 125831008,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.onClick(function () {
        local_1_0.registrationType = "controller";
        if (local_1_0.seats.length === 0) {
          if (!local_1_0.isSeatsLoading) {
            local_1_0.fetchSeats();
          }
        }
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity("roleController", 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity("roleController", 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.roleControllerButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("取消");
      Button.width("90%");
      Button.backgroundColor({
        "id": 125831008,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.onClick(function () {
        local_1_0.isRegisterSheetShow = false;
        local_1_0.registrationType = null;
        local_1_0.authErrorMessage = "";
        local_1_0.clearPasswordFields();
        local_1_0.resetControllerForm();
        local_1_0.resetPilotForm();
        local_1_0.selectedActivity = null;
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity("cancelButton", 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity("cancelButton", 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.cancelButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    Column.pop();
  }
  RegistrationFormSheet(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.showCustomAuth) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.CustomAuthForm.bind(local_1_0)();
        });
      } else if (local_1_0.registrationType === "controller") {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.ControllerRegistrationForm.bind(local_1_0)();
        });
      } else if (local_1_0.registrationType === "pilot") {
        local_1_0.ifElseBranchUpdateFunction(2, function () {
          local_1_0.PilotRegistrationForm.bind(local_1_0)();
        });
      } else if (local_1_0.registrationType === null) {
        local_1_0.ifElseBranchUpdateFunction(3, function () {
          local_1_0.RegistrationSelectionSheet.bind(local_1_0)();
        });
      } else if (local_1_0.selectedActivity) {
        local_1_0.ifElseBranchUpdateFunction(4, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Scroll.create();
          }, Scroll);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.padding(20);
            Column.backgroundColor({
              "id": 125831004,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Image.create(local_1_0.buildPosterUrl(ObservedObject.GetRawObject(local_1_0.selectedActivity)));
            Image.width("100%");
            Image.height(200);
            Image.objectFit(ImageFit.Cover);
            Image.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP]);
          }, Image);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.selectedActivity.title);
            Text.fontSize(24);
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
              "bottom": 5
            });
            Text.width("100%");
            Text.textAlign(TextAlign.Center);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("时间: " + local_1_0.selectedActivity.time + "");
            Text.fontSize(14);
            Text.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.margin({
              "bottom": 10
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.width("100%");
            Row.padding(20);
            Row.backgroundColor({
              "id": 125831008,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Row.borderRadius(10);
            Row.margin({
              "bottom": 10
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.layoutWeight(1);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.selectedActivity.departure_icao);
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.selectedActivity.departure_name);
            Text.fontSize(12);
            Text.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("→");
            Text.fontSize(20);
            Text.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.layoutWeight(1);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.selectedActivity.arrival_icao);
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.selectedActivity.arrival_name);
            Text.fontSize(12);
            Text.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          Column.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.padding(10);
            Column.backgroundColor({
              "id": 125831004,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Column.borderRadius(10);
            Column.margin({
              "bottom": 10
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("航路信息");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.textAlign(TextAlign.Start);
            Text.margin({
              "bottom": 5
            });
            Text.width("100%");
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.selectedActivity.route_info || "暂无航路信息");
            Text.fontSize(14);
            Text.fontColor({
              "id": 125830983,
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
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.padding(10);
            Column.backgroundColor({
              "id": 125831004,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Column.borderRadius(10);
            Column.margin({
              "bottom": 20
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("活动描述");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.textAlign(TextAlign.Start);
            Text.margin({
              "bottom": 5
            });
            Text.width("100%");
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.selectedActivity.description || "暂无活动描述");
            Text.fontSize(14);
            Text.fontColor({
              "id": 125830983,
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
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.padding(10);
            Column.backgroundColor({
              "id": 125831004,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Column.borderRadius(10);
            Column.margin({
              "bottom": 20
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.width("100%");
            Row.justifyContent(FlexAlign.SpaceBetween);
            Row.margin({
              "bottom": 10
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("已报名用户");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.layoutWeight(1);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.onClick(function () {
              local_1_0.isRegisteredUsersExpanded = !local_1_0.isRegisteredUsersExpanded;
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.isRegisteredUsersExpanded ? "收起" : "展开");
            Text.fontSize(14);
            Text.fontColor({
              "id": 125829186,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Image.create({
              "id": 16777342,
              "type": 20000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Image.width(16);
            Image.height(16);
            Image.rotate({
              "angle": local_1_0.isRegisteredUsersExpanded ? 180 : 0
            });
          }, Image);
          Row.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.isRegisteredUsersExpanded) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  Column.width("100%");
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  Column.width("100%");
                  Column.margin({
                    "bottom": 10
                  });
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("飞行员");
                  Text.fontSize(16);
                  Text.fontWeight(FontWeight.Bold);
                  Text.fontColor({
                    "id": 125830982,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.textAlign(TextAlign.Start);
                  Text.width("100%");
                  Text.margin({
                    "bottom": 5
                  });
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  If.create();
                  if (local_1_0.isRegisteredUsersLoading) {
                    local_1_0.ifElseBranchUpdateFunction(0, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Row.create();
                        Row.alignItems(VerticalAlign.Center);
                        Row.justifyContent(FlexAlign.Center);
                        Row.width("100%");
                        Row.padding(10);
                      }, Row);
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        LoadingProgress.create();
                        LoadingProgress.width(20);
                        LoadingProgress.height(20);
                      }, LoadingProgress);
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Text.create("加载中...");
                        Text.fontSize(14);
                        Text.fontColor({
                          "id": 125830983,
                          "type": 10001,
                          "params": [],
                          "bundleName": "com.example.ldpflyefb",
                          "moduleName": "entry"
                        });
                        Text.margin({
                          "left": 10
                        });
                      }, Text);
                      Text.pop();
                      Row.pop();
                    });
                  } else if (local_1_0.registeredPilots.length === 0) {
                    local_1_0.ifElseBranchUpdateFunction(1, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Text.create("暂无飞行员报名");
                        Text.fontSize(14);
                        Text.fontColor({
                          "id": 125830983,
                          "type": 10001,
                          "params": [],
                          "bundleName": "com.example.ldpflyefb",
                          "moduleName": "entry"
                        });
                        Text.width("100%");
                        Text.textAlign(TextAlign.Center);
                        Text.padding(10);
                      }, Text);
                      Text.pop();
                    });
                  } else {
                    local_1_0.ifElseBranchUpdateFunction(2, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        ForEach.create();
                        local_1_0.forEachUpdateFunction(p0, local_1_0.registeredPilots, function (p0) {
                          let local_2_0 = p0;
                          local_1_0.observeComponentCreation2(function (p0, p1) {
                            Row.create();
                            Row.width("100%");
                            Row.padding(10);
                            Row.backgroundColor({
                              "id": 125831004,
                              "type": 10001,
                              "params": [],
                              "bundleName": "com.example.ldpflyefb",
                              "moduleName": "entry"
                            });
                            Row.borderRadius(5);
                            Row.margin({
                              "bottom": 5
                            });
                          }, Row);
                          local_1_0.observeComponentCreation2(function (p0, p1) {
                            Image.create("https://q1.qlogo.cn/g?b=qq&nk=" + local_2_0.qq + "&s=640");
                            Image.width(40);
                            Image.height(40);
                            Image.borderRadius(20);
                            Image.margin({
                              "right": 10
                            });
                            Image.onError(function () {
                              console.warn("Failed to load QQ avatar for pilot:", local_2_0.callsign);
                            });
                            Image.onClick(function () {
                              local_1_0.showPersonalPage({
                                "cid": local_2_0.cid,
                                "nickname": "" + local_2_0.airline_code + "" + local_2_0.callsign + "",
                                "qq": local_2_0.qq,
                                "avatarUrl": "https://q1.qlogo.cn/g?b=qq&nk=" + local_2_0.qq + "&s=640"
                              });
                            });
                            Image.geometryTransition("avatar-" + local_2_0.qq + "", {
                              "follow": true
                            });
                          }, Image);
                          local_1_0.observeComponentCreation2(function (p0, p1) {
                            Column.create();
                            Column.layoutWeight(1);
                          }, Column);
                          local_1_0.observeComponentCreation2(function (p0, p1) {
                            Text.create("" + local_2_0.airline_code + "" + local_2_0.callsign + "");
                            Text.fontSize(14);
                            Text.fontWeight(FontWeight.Bold);
                            Text.fontColor({
                              "id": 125830982,
                              "type": 10001,
                              "params": [],
                              "bundleName": "com.example.ldpflyefb",
                              "moduleName": "entry"
                            });
                            Text.textAlign(TextAlign.Start);
                          }, Text);
                          Text.pop();
                          local_1_0.observeComponentCreation2(function (p0, p1) {
                            Text.create("CID: " + local_2_0.cid + "");
                            Text.fontSize(12);
                            Text.fontColor({
                              "id": 125830983,
                              "type": 10001,
                              "params": [],
                              "bundleName": "com.example.ldpflyefb",
                              "moduleName": "entry"
                            });
                            Text.textAlign(TextAlign.Start);
                          }, Text);
                          Text.pop();
                          Column.pop();
                          local_1_0.observeComponentCreation2(function (p0, p1) {
                            Text.create(new Date(local_2_0.departure_time).toLocaleTimeString("zh-CN", {
                              "hour": "2-digit",
                              "minute": "2-digit"
                            }));
                            Text.fontSize(12);
                            Text.fontColor({
                              "id": 125830983,
                              "type": 10001,
                              "params": [],
                              "bundleName": "com.example.ldpflyefb",
                              "moduleName": "entry"
                            });
                          }, Text);
                          Text.pop();
                          Row.pop();
                        });
                      }, ForEach);
                      ForEach.pop();
                    });
                  }
                }, If);
                If.pop();
                Column.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  Column.width("100%");
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("管制员");
                  Text.fontSize(16);
                  Text.fontWeight(FontWeight.Bold);
                  Text.fontColor({
                    "id": 125830982,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.textAlign(TextAlign.Start);
                  Text.width("100%");
                  Text.margin({
                    "bottom": 5
                  });
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  If.create();
                  if (local_1_0.isRegisteredUsersLoading) {
                    local_1_0.ifElseBranchUpdateFunction(0, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Row.create();
                        Row.alignItems(VerticalAlign.Center);
                        Row.justifyContent(FlexAlign.Center);
                        Row.width("100%");
                        Row.padding(10);
                      }, Row);
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        LoadingProgress.create();
                        LoadingProgress.width(20);
                        LoadingProgress.height(20);
                      }, LoadingProgress);
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Text.create("加载中...");
                        Text.fontSize(14);
                        Text.fontColor({
                          "id": 125830983,
                          "type": 10001,
                          "params": [],
                          "bundleName": "com.example.ldpflyefb",
                          "moduleName": "entry"
                        });
                        Text.margin({
                          "left": 10
                        });
                      }, Text);
                      Text.pop();
                      Row.pop();
                    });
                  } else if (local_1_0.registeredControllers.length === 0) {
                    local_1_0.ifElseBranchUpdateFunction(1, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        Text.create("暂无管制员报名");
                        Text.fontSize(14);
                        Text.fontColor({
                          "id": 125830983,
                          "type": 10001,
                          "params": [],
                          "bundleName": "com.example.ldpflyefb",
                          "moduleName": "entry"
                        });
                        Text.width("100%");
                        Text.textAlign(TextAlign.Center);
                        Text.padding(10);
                      }, Text);
                      Text.pop();
                    });
                  } else {
                    local_1_0.ifElseBranchUpdateFunction(2, function () {
                      local_1_0.observeComponentCreation2(function (p0, p1) {
                        ForEach.create();
                        local_1_0.forEachUpdateFunction(p0, local_1_0.registeredControllers, function (p0) {
                          let local_2_0 = p0;
                          local_1_0.observeComponentCreation2(function (p0, p1) {
                            Row.create();
                            Row.width("100%");
                            Row.padding(10);
                            Row.backgroundColor({
                              "id": 125831004,
                              "type": 10001,
                              "params": [],
                              "bundleName": "com.example.ldpflyefb",
                              "moduleName": "entry"
                            });
                            Row.borderRadius(5);
                            Row.margin({
                              "bottom": 5
                            });
                          }, Row);
                          local_1_0.observeComponentCreation2(function (p0, p1) {
                            Image.create("https://q1.qlogo.cn/g?b=qq&nk=" + local_2_0.qq + "&s=640");
                            Image.width(40);
                            Image.height(40);
                            Image.borderRadius(20);
                            Image.margin({
                              "right": 10
                            });
                            Image.onError(function () {
                              console.warn("Failed to load QQ avatar for controller:", local_2_0.callsign);
                            });
                            Image.onClick(function () {
                              local_1_0.showPersonalPage({
                                "cid": local_2_0.cid,
                                "nickname": local_2_0.callsign || "未知",
                                "qq": local_2_0.qq,
                                "avatarUrl": "https://q1.qlogo.cn/g?b=qq&nk=" + local_2_0.qq + "&s=640"
                              });
                            });
                            Image.geometryTransition("avatar-" + local_2_0.qq + "", {
                              "follow": true
                            });
                          }, Image);
                          local_1_0.observeComponentCreation2(function (p0, p1) {
                            Column.create();
                            Column.layoutWeight(1);
                          }, Column);
                          local_1_0.observeComponentCreation2(function (p0, p1) {
                            Text.create(local_2_0.callsign || "未知");
                            Text.fontSize(14);
                            Text.fontWeight(FontWeight.Bold);
                            Text.fontColor({
                              "id": 125830982,
                              "type": 10001,
                              "params": [],
                              "bundleName": "com.example.ldpflyefb",
                              "moduleName": "entry"
                            });
                            Text.textAlign(TextAlign.Start);
                          }, Text);
                          Text.pop();
                          local_1_0.observeComponentCreation2(function (p0, p1) {
                            Text.create("CID: " + local_2_0.cid + "");
                            Text.fontSize(12);
                            Text.fontColor({
                              "id": 125830983,
                              "type": 10001,
                              "params": [],
                              "bundleName": "com.example.ldpflyefb",
                              "moduleName": "entry"
                            });
                            Text.textAlign(TextAlign.Start);
                          }, Text);
                          Text.pop();
                          Column.pop();
                          local_1_0.observeComponentCreation2(function (p0, p1) {
                            Text.create(local_2_0.seat);
                            Text.fontSize(12);
                            Text.fontColor({
                              "id": 125830983,
                              "type": 10001,
                              "params": [],
                              "bundleName": "com.example.ldpflyefb",
                              "moduleName": "entry"
                            });
                          }, Text);
                          Text.pop();
                          Row.pop();
                        });
                      }, ForEach);
                      ForEach.pop();
                    });
                  }
                }, If);
                If.pop();
                Column.pop();
                Column.pop();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Button.createWithLabel("报名参加");
            Button.width("90%");
            v2 = local_1_0.isActivityRegistrable(ObservedObject.GetRawObject(local_1_0.selectedActivity)) ? {
              "id": 16777270,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            } : {
              "id": 125831008,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            };
            Button.backgroundColor(v2);
            v2 = local_1_0.isActivityRegistrable(ObservedObject.GetRawObject(local_1_0.selectedActivity)) ? {
              "id": 16777264,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            } : {
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            };
            Button.fontColor(v2);
            Button.onClick(function () {
              local_1_0.registrationType = null;
            });
            Button.enabled(local_1_0.isActivityRegistrable(ObservedObject.GetRawObject(local_1_0.selectedActivity)));
            Button.margin({
              "bottom": 20
            });
            Button.onTouch(function (p0) {
              if (p0.type === TouchType.Down) {
                local_1_0.animateLightIntensity("registrationClose", 3);
              } else if (p0.type === TouchType.Up) {
                local_1_0.animateLightIntensity("registrationClose", 0);
              }
            });
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "color": Color.White,
                "intensity": local_1_0.registrationCloseButtonLightIntensity,
                "height": 100
              }
            }).buildEffect();
            Button.visualEffect(v2);
          }, Button);
          Button.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Button.createWithLabel("关闭");
            Button.width("90%");
            Button.backgroundColor({
              "id": 125831008,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.onClick(function () {
              local_1_0.isRegisterSheetShow = false;
              local_1_0.selectedActivity = null;
            });
            Button.margin({
              "bottom": 20
            });
            Button.onTouch(function (p0) {
              if (p0.type === TouchType.Down) {
                local_1_0.animateLightIntensity("close", 3);
              } else if (p0.type === TouchType.Up) {
                local_1_0.animateLightIntensity("close", 0);
              }
            });
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "color": Color.White,
                "intensity": local_1_0.closeButtonLightIntensity,
                "height": 100
              }
            }).buildEffect();
            Button.visualEffect(v2);
          }, Button);
          Button.pop();
          Column.pop();
          Scroll.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(5, function () {
          local_1_0.RegistrationSelectionSheet.bind(local_1_0)();
        });
      }
    }, If);
    If.pop();
  }
  ViewRegisteredUsersSheet(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Scroll.create();
    }, Scroll);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.padding(20);
      Column.backgroundColor({
        "id": 125831004,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("已报名用户");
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
        "bottom": 20
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isViewRegisteredUsersLoading) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.alignItems(VerticalAlign.Center);
            Row.justifyContent(FlexAlign.Center);
            Row.width("100%");
            Row.padding(20);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            LoadingProgress.create();
            LoadingProgress.width(20);
            LoadingProgress.height(20);
          }, LoadingProgress);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("加载中...");
            Text.fontSize(14);
            Text.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.margin({
              "left": 10
            });
          }, Text);
          Text.pop();
          Row.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.margin({
              "bottom": 20
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("飞行员");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.textAlign(TextAlign.Start);
            Text.width("100%");
            Text.margin({
              "bottom": 10
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.viewRegisteredUsersPilots.length === 0) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("暂无飞行员报名");
                  Text.fontSize(14);
                  Text.fontColor({
                    "id": 125830983,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.width("100%");
                  Text.textAlign(TextAlign.Center);
                  Text.padding(20);
                }, Text);
                Text.pop();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  ForEach.create();
                  local_1_0.forEachUpdateFunction(p0, local_1_0.viewRegisteredUsersPilots, function (p0) {
                    let local_2_0 = p0;
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Row.create();
                      Row.width("100%");
                      Row.padding(10);
                      Row.backgroundColor({
                        "id": 125831004,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                      Row.borderRadius(5);
                      Row.margin({
                        "bottom": 5
                      });
                    }, Row);
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Image.create("https://q1.qlogo.cn/g?b=qq&nk=" + local_2_0.qq + "&s=640");
                      Image.width(40);
                      Image.height(40);
                      Image.borderRadius(20);
                      Image.margin({
                        "right": 10
                      });
                      Image.onError(function () {
                        console.warn("Failed to load QQ avatar for pilot:", local_2_0.callsign);
                      });
                      Image.onClick(function () {
                        local_1_0.showPersonalPage({
                          "cid": local_2_0.cid,
                          "nickname": "" + local_2_0.airline_code + "" + local_2_0.callsign + "",
                          "qq": local_2_0.qq,
                          "avatarUrl": "https://q1.qlogo.cn/g?b=qq&nk=" + local_2_0.qq + "&s=640"
                        });
                      });
                      Image.geometryTransition("avatar-" + local_2_0.qq + "", {
                        "follow": true
                      });
                    }, Image);
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Column.create();
                      Column.layoutWeight(1);
                    }, Column);
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Text.create("" + local_2_0.airline_code + "" + local_2_0.callsign + "");
                      Text.fontSize(14);
                      Text.fontWeight(FontWeight.Bold);
                      Text.fontColor({
                        "id": 125830982,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                      Text.textAlign(TextAlign.Start);
                    }, Text);
                    Text.pop();
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Text.create("CID: " + local_2_0.cid + "");
                      Text.fontSize(12);
                      Text.fontColor({
                        "id": 125830983,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                      Text.textAlign(TextAlign.Start);
                    }, Text);
                    Text.pop();
                    Column.pop();
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Text.create(new Date(local_2_0.departure_time).toLocaleTimeString("zh-CN", {
                        "hour": "2-digit",
                        "minute": "2-digit"
                      }));
                      Text.fontSize(12);
                      Text.fontColor({
                        "id": 125830983,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                    }, Text);
                    Text.pop();
                    Row.pop();
                  });
                }, ForEach);
                ForEach.pop();
              });
            }
          }, If);
          If.pop();
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("管制员");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.textAlign(TextAlign.Start);
            Text.width("100%");
            Text.margin({
              "bottom": 10
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.viewRegisteredUsersControllers.length === 0) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("暂无管制员报名");
                  Text.fontSize(14);
                  Text.fontColor({
                    "id": 125830983,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.width("100%");
                  Text.textAlign(TextAlign.Center);
                  Text.padding(20);
                }, Text);
                Text.pop();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  ForEach.create();
                  local_1_0.forEachUpdateFunction(p0, local_1_0.viewRegisteredUsersControllers, function (p0) {
                    let local_2_0 = p0;
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Row.create();
                      Row.width("100%");
                      Row.padding(10);
                      Row.backgroundColor({
                        "id": 125831004,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                      Row.borderRadius(5);
                      Row.margin({
                        "bottom": 5
                      });
                    }, Row);
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Image.create("https://q1.qlogo.cn/g?b=qq&nk=" + local_2_0.qq + "&s=640");
                      Image.width(40);
                      Image.height(40);
                      Image.borderRadius(20);
                      Image.margin({
                        "right": 10
                      });
                      Image.onError(function () {
                        console.warn("Failed to load QQ avatar for controller:", local_2_0.callsign);
                      });
                      Image.onClick(function () {
                        local_1_0.showPersonalPage({
                          "cid": local_2_0.cid,
                          "nickname": local_2_0.callsign || "未知",
                          "qq": local_2_0.qq,
                          "avatarUrl": "https://q1.qlogo.cn/g?b=qq&nk=" + local_2_0.qq + "&s=640"
                        });
                      });
                      Image.geometryTransition("avatar-" + local_2_0.qq + "", {
                        "follow": true
                      });
                    }, Image);
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Column.create();
                      Column.layoutWeight(1);
                    }, Column);
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Text.create(local_2_0.callsign || "未知");
                      Text.fontSize(14);
                      Text.fontWeight(FontWeight.Bold);
                      Text.fontColor({
                        "id": 125830982,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                      Text.textAlign(TextAlign.Start);
                    }, Text);
                    Text.pop();
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Text.create("CID: " + local_2_0.cid + "");
                      Text.fontSize(12);
                      Text.fontColor({
                        "id": 125830983,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                      Text.textAlign(TextAlign.Start);
                    }, Text);
                    Text.pop();
                    Column.pop();
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Text.create(local_2_0.seat);
                      Text.fontSize(12);
                      Text.fontColor({
                        "id": 125830983,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                    }, Text);
                    Text.pop();
                    Row.pop();
                  });
                }, ForEach);
                ForEach.pop();
              });
            }
          }, If);
          If.pop();
          Column.pop();
        });
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("关闭");
      Button.width("90%");
      Button.backgroundColor({
        "id": 125831008,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.onClick(function () {
        local_1_0.isViewRegisteredUsersSheetShow = false;
      });
      Button.margin({
        "top": 20
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.animateLightIntensity("viewClose", 3);
        } else if (p0.type === TouchType.Up) {
          local_1_0.animateLightIntensity("viewClose", 0);
        }
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "color": Color.White,
          "intensity": local_1_0.viewCloseButtonLightIntensity,
          "height": 100
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    Column.pop();
    Scroll.pop();
  }
  PersonalPageBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.selectedUserInfo) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create({
              "space": 20
            });
            Column.padding({
              "top": 20
            });
            Column.width("100%");
            Column.height("100%");
            Column.backgroundColor({
              "id": 16777257,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            globalThis.Gesture.create(GesturePriority.Low);
            PanGesture.create({
              "direction": PanDirection.Left
            });
            PanGesture.onActionStart(function () {});
            PanGesture.onActionUpdate(function (p0) {});
            PanGesture.onActionEnd(function () {
              local_1_0.closePersonalPage();
            });
            PanGesture.pop();
            globalThis.Gesture.pop();
            Column.onClick(function () {
              local_1_0.closePersonalPage();
            });
            Column.transition(TransitionEffect.asymmetric(TransitionEffect.opacity(0.99), TransitionEffect.OPACITY));
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Image.create(local_1_0.selectedUserInfo.avatarUrl);
            Image.size({
              "width": 200,
              "height": 200
            });
            Image.borderRadius(100);
            Image.geometryTransition("avatar-" + local_1_0.selectedUserInfo.qq + "");
            Image.clip(true);
            Image.transition(TransitionEffect.opacity(0.99));
            Image.onError(function () {
              console.warn("Failed to load user avatar");
            });
          }, Image);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.selectedUserInfo.nickname);
            Text.font({
              "size": 30,
              "weight": 600
            });
            Text.transition(TransitionEffect.asymmetric(TransitionEffect.OPACITY.combine(TransitionEffect.translate({
              "y": 100
            })), TransitionEffect.OPACITY.animation({
              "duration": 0
            })));
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("QQ: " + local_1_0.selectedUserInfo.qq + "");
            Text.font({
              "size": 16
            });
            Text.transition(TransitionEffect.asymmetric(TransitionEffect.OPACITY.combine(TransitionEffect.translate({
              "y": 100
            })), TransitionEffect.OPACITY.animation({
              "duration": 0
            })));
            Text.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.selectedUserInfo.signature) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create(local_1_0.selectedUserInfo.signature);
                  Text.font({
                    "size": 14
                  });
                  Text.textAlign(TextAlign.Center);
                  Text.padding({
                    "left": 20,
                    "right": 20
                  });
                  Text.transition(TransitionEffect.asymmetric(TransitionEffect.OPACITY.combine(TransitionEffect.translate({
                    "y": 100
                  })), TransitionEffect.OPACITY.animation({
                    "duration": 0
                  })));
                  Text.fontColor({
                    "id": 125830984,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                }, Text);
                Text.pop();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("点击空白处关闭");
            Text.font({
              "size": 12
            });
            Text.transition(TransitionEffect.asymmetric(TransitionEffect.OPACITY.combine(TransitionEffect.translate({
              "y": 100
            })), TransitionEffect.OPACITY.animation({
              "duration": 0
            })));
            Text.fontColor({
              "id": 125830984,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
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
  }
  ExpandableDescription(p0, p1, p2) {
    let local_1_2 = this;
    let local_1_1 = p0;
    let local_1_0 = p1;
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.margin({
        "bottom": 10
      });
    }, Column);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Text.create("活动描述");
      Text.fontSize(14);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Start);
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_2.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding(5);
      Column.backgroundColor({
        "id": 125831004,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.borderRadius(5);
    }, Column);
    local_1_2.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_2.isDescriptionExpanded(local_1_0)) {
        local_1_2.ifElseBranchUpdateFunction(0, function () {
          local_1_2.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_1 || "暂无活动描述");
            Text.fontSize(12);
            Text.fontColor({
              "id": 125829186,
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
      } else {
        local_1_2.ifElseBranchUpdateFunction(1, function () {
          local_1_2.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_1 || "暂无活动描述");
            Text.fontSize(12);
            Text.fontColor({
              "id": 125829186,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.textAlign(TextAlign.Start);
            Text.width("100%");
            Text.maxLines(3);
            Text.textOverflow({
              "overflow": TextOverflow.Ellipsis
            });
          }, Text);
          Text.pop();
        });
      }
    }, If);
    If.pop();
    Column.pop();
    local_1_2.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_1 && local_1_1.length > 100) {
        local_1_2.ifElseBranchUpdateFunction(0, function () {
          local_1_2.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.alignItems(VerticalAlign.Center);
            Row.padding({
              "top": 5
            });
          }, Row);
          local_1_2.observeComponentCreation2(function (p0, p1) {
            let v2 = local_1_2.isDescriptionExpanded(local_1_0) ? "收起" : "展开";
            Text.create(v2);
            Text.fontSize(12);
            Text.fontColor({
              "id": 125829186,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.onClick(function () {
              local_1_2.toggleDescriptionExpand(local_1_0);
            });
          }, Text);
          Text.pop();
          local_1_2.observeComponentCreation2(function (p0, p1) {
            Image.create({
              "id": 16777342,
              "type": 20000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Image.width(12);
            Image.height(12);
            Image.rotate({
              "angle": local_1_2.isDescriptionExpanded(local_1_0) ? 180 : 0
            });
            Image.margin({
              "left": 4
            });
          }, Image);
          Row.pop();
        });
      } else {
        local_1_2.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Column.pop();
  }
  isDescriptionExpanded(p0) {
    let v0;
    let local_1_0 = p0;
    v0 = this.expandedDescriptions.find(function (p0) {
      return p0.activityId === local_1_0;
    });
    return v0 && v0.isExpanded;
  }
  toggleDescriptionExpand(p0) {
    let v0;
    let local_1_0 = p0;
    v0 = this.expandedDescriptions.findIndex(function (p0) {
      return p0.activityId === local_1_0;
    });
    if (v0 === -1) {
      this.expandedDescriptions.push({
        "activityId": local_1_0,
        "isExpanded": true
      });
    } else {
      this.expandedDescriptions[v0] = {
        "activityId": local_1_0,
        "isExpanded": !this.expandedDescriptions[v0].isExpanded
      };
    }
  }
  isLatestActivity(p0) {
    return p0 === 0;
  }
  animateLightIntensity(p0, p1) {
    let local_1_2, local_1_3, local_1_4;
    let local_1_5 = this;
    let local_1_0 = p0;
    let local_1_1 = p1;
    if (local_1_5.lightAnimationTimers.has(local_1_0)) {
      clearInterval(local_1_5.lightAnimationTimers.get(local_1_0));
    }
    local_1_3 = function (p0) {
      switch (local_1_0) {
        case "refresh":
          local_1_5.refreshButtonLightIntensity = p0;
          break;
        case "backButton":
          local_1_5.backButtonLightIntensity = p0;
          break;
        case "cancelButton":
          local_1_5.cancelButtonLightIntensity = p0;
          break;
        case "submitControllerButton":
        case "submitPilotButton":
          local_1_5.submitButtonLightIntensity = p0;
          break;
        case "rolePilot":
          local_1_5.rolePilotButtonLightIntensity = p0;
          break;
        case "roleController":
          local_1_5.roleControllerButtonLightIntensity = p0;
          break;
        case "customAuthCancel":
          local_1_5.customAuthCancelButtonLightIntensity = p0;
          break;
        case "customAuthVerify":
          local_1_5.customAuthVerifyButtonLightIntensity = p0;
          break;
        case "close":
          local_1_5.closeButtonLightIntensity = p0;
          break;
        case "viewClose":
          local_1_5.viewCloseButtonLightIntensity = p0;
          break;
        case "registrationClose":
          local_1_5.registrationCloseButtonLightIntensity = p0;
          break;
      }
    };
    local_1_2 = 0;
    switch (local_1_0) {
      case "refresh":
        local_1_2 = local_1_5.refreshButtonLightIntensity;
        break;
      case "backButton":
        local_1_2 = local_1_5.backButtonLightIntensity;
        break;
      case "cancelButton":
        local_1_2 = local_1_5.cancelButtonLightIntensity;
        break;
      case "submitControllerButton":
      case "submitPilotButton":
        local_1_2 = local_1_5.submitButtonLightIntensity;
        break;
      case "rolePilot":
        local_1_2 = local_1_5.rolePilotButtonLightIntensity;
        break;
      case "roleController":
        local_1_2 = local_1_5.roleControllerButtonLightIntensity;
        break;
      case "customAuthCancel":
        local_1_2 = local_1_5.customAuthCancelButtonLightIntensity;
        break;
      case "customAuthVerify":
        local_1_2 = local_1_5.customAuthVerifyButtonLightIntensity;
        break;
      case "close":
        local_1_2 = local_1_5.closeButtonLightIntensity;
        break;
      case "viewClose":
        local_1_2 = local_1_5.viewCloseButtonLightIntensity;
        break;
      case "registrationClose":
        local_1_2 = local_1_5.registrationCloseButtonLightIntensity;
        break;
    }
    local_1_4 = setInterval(function () {
      if (Math.abs(local_1_1 - local_1_2 /*currentIntensity*/) < 0.1) {
        local_1_3(local_1_1);
        clearInterval(local_1_4);
        local_1_5.lightAnimationTimers.delete(local_1_0);
        return;
      }
      local_1_2 += (local_1_1 - local_1_2 /*currentIntensity*/) * 0.1;
      local_1_3(local_1_2 /*currentIntensity*/);
      return;
    }, 16);
    local_1_5.lightAnimationTimers.set(local_1_0, local_1_4);
  }
  animateActivityButtonLightIntensity(p0, p1, p2) {
    let v0, acc;
    let local_1_1, local_1_4;
    let local_1_6 = this;
    let local_1_3 = p0;
    let local_1_2 = p1;
    let local_1_0 = p2;
    let local_1_5 = "" + local_1_2 + "-" + local_1_3 + "";
    if (local_1_6.lightAnimationTimers.has(local_1_5)) {
      clearInterval(local_1_6.lightAnimationTimers.get(local_1_5));
    }
    v0 = 0;
    local_1_1 = 0;
    switch (local_1_2) {
      case "calendar":
        acc = local_1_6.calendarButtonLightIntensities.get(local_1_3);
        if (acc) {
          v0 = acc;
        }
        local_1_1 = v0;
        break;
      case "viewUsers":
        acc = local_1_6.viewUsersButtonLightIntensities.get(local_1_3);
        if (acc) {
          v0 = acc;
        }
        local_1_1 = v0;
        break;
      case "register":
        acc = local_1_6.registerButtonLightIntensities.get(local_1_3);
        if (acc) {
          v0 = acc;
        }
        local_1_1 = v0;
        break;
    }
    local_1_4 = setInterval(function () {
      if (Math.abs(local_1_0 - local_1_1 /*currentIntensity*/) < 0.1) {
        switch (local_1_2) {
          case "calendar":
            local_1_6.calendarButtonLightIntensities.set(local_1_3, local_1_0);
            break;
          case "viewUsers":
            local_1_6.viewUsersButtonLightIntensities.set(local_1_3, local_1_0);
            break;
          case "register":
            local_1_6.registerButtonLightIntensities.set(local_1_3, local_1_0);
            break;
        }
        clearInterval(local_1_4);
        local_1_6.lightAnimationTimers.delete(local_1_5);
        return;
      }
      local_1_1 += (local_1_0 - local_1_1 /*currentIntensity*/) * 0.1;
      switch (local_1_2) {
        case "calendar":
          local_1_6.calendarButtonLightIntensities.set(local_1_3, local_1_1 /*currentIntensity*/);
          break;
        case "viewUsers":
          local_1_6.viewUsersButtonLightIntensities.set(local_1_3, local_1_1 /*currentIntensity*/);
          break;
        case "register":
          local_1_6.registerButtonLightIntensities.set(local_1_3, local_1_1 /*currentIntensity*/);
          break;
      }
      return;
    }, 16);
    local_1_6.lightAnimationTimers.set(local_1_5, local_1_4);
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*HdsNavigationTitleMode*/, v3;
      HdsNavigation.create(new NavPathStack(), {
        "moduleName": "entry",
        "pagePath": "entry/src/main/ets/pages/activity",
        "isUserCreateStack": false
      });
      v2 = {
        "content": null,
        "style": null,
        "avoidLayoutSafeArea": false,
        "enableComponentSafeArea": false
      };
      v3 = {
        "title": {
          "mainTitle": "活动列表",
          "subTitle": "查看所有活动"
        },
        "menu": null
      };
      v3.menu = {
        "value": [{
          "content": {
            "icon": "resources/base/media/arrow_clockwise.svg",
            "label": "刷新",
            "action": function () {
              local_1_0.fetchAllActivities();
              local_1_0.fetchSeats();
              local_1_0.checkLoginStatus();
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
          "materialType": local_1_0.materialType,
          "materialLevel": local_1_0.materialLevel
        }
      };
      HdsNavigation.titleBar(v2);
      HdsNavigation.hideBackButton(false);
      HdsNavigation.titleMode(HdsNavigationTitleMode.MINI);
      HdsNavigation.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP, LayoutSafeAreaEdge.BOTTOM]);
    }, HdsNavigation);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v3;
      Column.create();
      Column.backgroundColor({
        "id": 125831004,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.BOTTOM]);
      v3 = local_1_0.isRegisterSheetShow ? {
        "builder": function () {
          local_1_0.RegistrationFormSheet();
        }
      } : {
        "builder": function () {
          local_1_0.ViewRegisteredUsersSheet();
        }
      };
      Column.bindSheet(local_1_0.isRegisterSheetShow || local_1_0.isViewRegisteredUsersSheetShow, v3, {
        "preferType": SheetType.CENTER,
        "detents": [SheetSize.FIT_CONTENT],
        "dragBar": true,
        "showClose": true,
        "title": local_1_0.isRegisterSheetShow ? {
          "title": "活动报名",
          "subtitle": "查看活动详情并报名"
        } : {
          "title": "已报名用户",
          "subtitle": "查看本次活动已报名的用户"
        },
        "backgroundColor": Color.Transparent,
        "systemMaterial": new uiMaterial.ImmersiveMaterial({
          "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
        }),
        "onWillDismiss": function () {
          if (local_1_0.isRegisterSheetShow) {
            local_1_0.isRegisterSheetShow = false;
            local_1_0.registrationType = null;
            local_1_0.showCustomAuth = false;
            local_1_0.authErrorMessage = "";
            local_1_0.clearPasswordFields();
            local_1_0.resetControllerForm();
            local_1_0.resetPilotForm();
            local_1_0.selectedActivity = null;
          } else if (local_1_0.isViewRegisteredUsersSheetShow) {
            local_1_0.isViewRegisteredUsersSheetShow = false;
          }
          return true;
        }
      });
      Column.bindContentCover(local_1_0.isPersonalPageShow, {
        "builder": function () {
          local_1_0.PersonalPageBuilder();
        }
      }, {
        "modalTransition": ModalTransition.DEFAULT,
        "backgroundColor": Color.Transparent,
        "enableSafeArea": true
      });
      Column.opacity(local_1_0.alphaValue);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isLoading) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.alignItems(VerticalAlign.Center);
            Row.justifyContent(FlexAlign.Center);
            Row.layoutWeight(1);
            Row.backgroundColor({
              "id": 125831004,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            LoadingProgress.create();
            LoadingProgress.width(30);
            LoadingProgress.height(30);
          }, LoadingProgress);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("加载中...");
            Text.fontSize(16);
            Text.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.margin({
              "left": 10
            });
          }, Text);
          Text.pop();
          Row.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.layoutWeight(1);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Scroll.create();
            Scroll.layoutWeight(1);
          }, Scroll);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.padding(10);
            Column.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.BOTTOM]);
            Column.backgroundColor({
              "id": 125831004,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Blank.create();
            Blank.height(80);
            Blank.backgroundColor({
              "id": 125831004,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Blank);
          Blank.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            ForEach.create();
            local_1_0.forEachUpdateFunction(p0, local_1_0.activities, function (p0, p1) {
              let local_2_1 = p1;
              let local_2_0 = p0;
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Column.create();
                Column.width("100%");
                Column.padding(10);
                Column.backgroundColor({
                  "id": 125831004,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Column.borderRadius(10);
                Column.margin({
                  "bottom": 10
                });
              }, Column);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Image.create(local_1_0.buildPosterUrl(local_2_0));
                Image.width("100%");
                Image.height(150);
                Image.objectFit(ImageFit.Cover);
                Image.onComplete(function () {
                  console.info("Activity list poster loaded successfully for activity:", local_2_0.id);
                });
                Image.onError(function () {
                  console.error("Failed to load activity list poster for activity:", local_2_0.id);
                });
              }, Image);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(local_2_0.title);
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
                  "top": 10,
                  "bottom": 5
                });
                Text.maxLines(1);
                Text.textOverflow({
                  "overflow": TextOverflow.Ellipsis
                });
              }, Text);
              Text.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create("时间: " + local_2_0.time + "");
                Text.fontSize(12);
                Text.fontColor({
                  "id": 125830983,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Text.margin({
                  "bottom": 5
                });
              }, Text);
              Text.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Row.create();
                Row.margin({
                  "bottom": 10
                });
              }, Row);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(local_2_0.departure_icao);
                Text.fontSize(14);
                Text.fontWeight(FontWeight.Bold);
                Text.fontColor({
                  "id": 125830982,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
              }, Text);
              Text.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(" → ");
                Text.fontSize(14);
                Text.fontColor({
                  "id": 125830983,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
              }, Text);
              Text.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(local_2_0.arrival_icao);
                Text.fontSize(14);
                Text.fontWeight(FontWeight.Bold);
                Text.fontColor({
                  "id": 125830982,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
              }, Text);
              Text.pop();
              Row.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Column.create();
                Column.width("100%");
                Column.padding(5);
                Column.backgroundColor({
                  "id": 125831004,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Column.borderRadius(5);
                Column.margin({
                  "bottom": 10
                });
              }, Column);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create("航路信息");
                Text.fontSize(14);
                Text.fontWeight(FontWeight.Bold);
                Text.fontColor({
                  "id": 125830982,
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
                Text.create(local_2_0.route_info || "暂无航路信息");
                Text.fontSize(12);
                Text.fontColor({
                  "id": 125830983,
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
              local_1_0.ExpandableDescription.bind(local_1_0)(local_2_0.description, local_2_0.id);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Row.create();
                Row.width("100%");
              }, Row);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v3 /*hdsEffect*/, v5, v6 /*hdsEffect*/;
                Button.createWithLabel("添加日历");
                Button.layoutWeight(1);
                Button.margin({
                  "right": 5
                });
                Button.fontSize(12);
                Button.backgroundColor({
                  "id": 125831008,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Button.fontColor({
                  "id": 125830982,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Button.onClick(function () {
                  local_1_0.addActivityToCalendarWithConfirmation(local_2_0);
                });
                Button.onTouch(function (p0) {
                  if (p0.type === TouchType.Down) {
                    local_1_0.animateActivityButtonLightIntensity(local_2_0.id, "calendar", 3);
                  } else if (p0.type === TouchType.Up) {
                    local_1_0.animateActivityButtonLightIntensity(local_2_0.id, "calendar", 0);
                  }
                });
                v3 = new hdsEffect.HdsEffectBuilder();
                v5 = {
                  "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
                  "options": null
                };
                v6 = {
                  "color": Color.White,
                  "intensity": local_1_0.calendarButtonLightIntensities.get(local_2_0.id) || 0,
                  "height": 100
                };
                v5.options = v6;
                Button.visualEffect(v3.pointLight(v5).buildEffect());
              }, Button);
              Button.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                If.create();
                if (local_1_0.isLatestActivity(local_2_1)) {
                  local_1_0.ifElseBranchUpdateFunction(0, function () {
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      let v3 /*hdsEffect*/, v5, v6 /*hdsEffect*/;
                      Button.createWithLabel("报名用户");
                      Button.layoutWeight(1);
                      Button.margin({
                        "left": 5,
                        "right": 5
                      });
                      Button.fontSize(12);
                      Button.backgroundColor({
                        "id": 125831008,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                      Button.fontColor({
                        "id": 125830982,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                      Button.onClick(function () {
                        local_1_0.showViewRegisteredUsers(local_2_0);
                      });
                      Button.onTouch(function (p0) {
                        if (p0.type === TouchType.Down) {
                          local_1_0.animateActivityButtonLightIntensity(local_2_0.id, "viewUsers", 3);
                        } else if (p0.type === TouchType.Up) {
                          local_1_0.animateActivityButtonLightIntensity(local_2_0.id, "viewUsers", 0);
                        }
                      });
                      v3 = new hdsEffect.HdsEffectBuilder();
                      v5 = {
                        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
                        "options": null
                      };
                      v6 = {
                        "color": Color.White,
                        "intensity": local_1_0.viewUsersButtonLightIntensities.get(local_2_0.id) || 0,
                        "height": 100
                      };
                      v5.options = v6;
                      Button.visualEffect(v3.pointLight(v5).buildEffect());
                    }, Button);
                    Button.pop();
                  });
                } else {
                  local_1_0.ifElseBranchUpdateFunction(1, function () {});
                }
              }, If);
              If.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v2 /*hdsEffect*/, v5 /*activity*/, v6 /*hdsEffect*/;
                Button.createWithLabel("报名");
                Button.layoutWeight(1);
                v2 = {
                  "left": null
                };
                !local_1_0.isLatestActivity(local_2_1);
                v2.left = 5;
                Button.margin(v2);
                Button.fontSize(12);
                v2 = local_1_0.isActivityRegistrable(local_2_0) ? {
                  "id": 16777270,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                } : {
                  "id": 125831008,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                };
                Button.backgroundColor(v2);
                v2 = local_1_0.isActivityRegistrable(local_2_0) ? {
                  "id": 16777264,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                } : {
                  "id": 125830982,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                };
                Button.fontColor(v2);
                Button.onClick(function () {
                  local_1_0.showRegistration(undefined, local_2_0);
                });
                Button.enabled(local_1_0.isActivityRegistrable(local_2_0));
                Button.onTouch(function (p0) {
                  if (p0.type === TouchType.Down) {
                    local_1_0.animateActivityButtonLightIntensity(local_2_0.id, "register", 3);
                  } else if (p0.type === TouchType.Up) {
                    local_1_0.animateActivityButtonLightIntensity(local_2_0.id, "register", 0);
                  }
                });
                v2 = new hdsEffect.HdsEffectBuilder();
                v5 = {
                  "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
                  "options": null
                };
                v6 = {
                  "color": Color.White,
                  "intensity": local_1_0.registerButtonLightIntensities.get(local_2_0.id) || 0,
                  "height": 100
                };
                v5.options = v6;
                v2 = v2.pointLight(v5).buildEffect();
                Button.visualEffect(v2);
              }, Button);
              Button.pop();
              Row.pop();
              Column.pop();
            }, function (p0, p1) {
              return "" + p0.id + "_" + p1 + "";
            }, true, true);
          }, ForEach);
          ForEach.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("已经到底部了");
            Text.width("100%");
            Text.textAlign(TextAlign.Center);
            Text.fontSize(14);
            Text.fontColor({
              "id": 125830984,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.padding({
              "top": 10,
              "bottom": 10
            });
          }, Text);
          Text.pop();
          Column.pop();
          Scroll.pop();
          Column.pop();
        });
      }
    }, If);
    If.pop();
    Column.pop();
    HdsNavigation.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new ActivityList(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/activity",
  "pageFullPath": "entry/src/main/ets/pages/activity",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
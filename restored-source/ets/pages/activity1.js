/*
* class name:L&entry/src/main/ets/pages/activity1&;
* Source code created from a .abc file.
*/
import { HdsNavigation } from "@hms:hds.hdsBaseComponent";
import { LengthMetrics } from "@ohos:arkui.node";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { appCalendar } from "@normalized:N&&&entry/src/main/ets/entryability/EntryAbility&";
import calendarManager from "@ohos:calendarManager";
import cryptoFramework from "@ohos:security.cryptoFramework";
import dataPreferences from "@ohos:data.preferences";
import http from "@ohos:net.http";
import promptAction from "@ohos:promptAction";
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
    v1.__isAuthenticating = new ObservedPropertySimplePU(false, v1, "isAuthenticating");
    v1.__showCustomAuth = new ObservedPropertySimplePU(false, v1, "showCustomAuth");
    v1.__authErrorMessage = new ObservedPropertySimplePU("", v1, "authErrorMessage");
    v1.__expandedDescriptions = new ObservedPropertyObjectPU([], v1, "expandedDescriptions");
    v1.baseUrl = "https://system.ldpfly.cn/";
    v1.pendingRegistrationType = null;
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
    if (p0.baseUrl !== undefined) {
      this.baseUrl = p0.baseUrl;
    }
    if (p0.pendingRegistrationType !== undefined) {
      this.pendingRegistrationType = p0.pendingRegistrationType;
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
    this.__isAuthenticating.purgeDependencyOnElmtId(p0);
    this.__showCustomAuth.purgeDependencyOnElmtId(p0);
    this.__authErrorMessage.purgeDependencyOnElmtId(p0);
    this.__expandedDescriptions.purgeDependencyOnElmtId(p0);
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
    this.__isAuthenticating.aboutToBeDeleted();
    this.__showCustomAuth.aboutToBeDeleted();
    this.__authErrorMessage.aboutToBeDeleted();
    this.__expandedDescriptions.aboutToBeDeleted();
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
  static getEntryName() {
    return "ActivityList";
  }
  aboutToAppear() {
    this.fetchAllActivities();
    this.fetchSeats();
    this.checkLoginStatus();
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
    let local_1_0;
    let local_1_1 = this;
    local_1_1.isDetailLoading = true;
    local_1_0 = http.createHttp();
    console.info("Sending detail request to:", "" + local_1_1.baseUrl + "/hmos/activity_detail.php?id=" + p0 + "");
    local_1_0.request("" + local_1_1.baseUrl + "/hmos/activity_detail.php?id=" + p0 + "", {
      "method": http.RequestMethod.GET,
      "header": {
        "Content-Type": "application/json"
      }
    }, function (p0, p1) {
      let v1, acc;
      local_1_1.isDetailLoading = false;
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
          local_1_1.selectedActivity = acc.data;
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
      local_1_0.destroy();
      return;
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
      promptAction.showToast({
        "message": "日历服务不可用，请检查权限设置",
        "duration": 2000
      });
      return undefined;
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
    v0 = "seat=" + encodeURIComponent(local_1_1.seat) + "&cid=" + encodeURIComponent(v0) + "&password=" + encodeURIComponent(local_1_1.controllerPassword || "");
    v5.extraData = v0 + "";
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
            "duration": 2000
          });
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
    v0 = "airlineCode=" + encodeURIComponent(local_1_1.airlineCode) + "&callSign=" + encodeURIComponent(local_1_1.callSign) + "&cid=" + encodeURIComponent(v0) + "&departureTime=" + encodeURIComponent(local_1_1.departureTime) + "&gate=" + encodeURIComponent(local_1_1.gate) + "&clearanceType=" + encodeURIComponent(local_1_1.clearanceType) + "&password=" + encodeURIComponent(local_1_1.pilotPassword || "");
    v5.extraData = v0 + "";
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
            "duration": 2000
          });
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
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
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
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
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
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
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
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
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
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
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
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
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
  }
  resetPilotForm() {
    this.airlineCode = "";
    this.callSign = "";
    this.pilotCid = "";
    this.departureTime = "";
    this.gate = "";
    this.clearanceType = "放行";
    this.pilotPassword = "";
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
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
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
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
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
    }, Button);
    Button.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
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
            let v2;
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
          }, Button);
          Button.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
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
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2, v3, v4, v5 /*LengthMetrics*/;
      HdsNavigation.create(new NavPathStack(), {
        "moduleName": "entry",
        "pagePath": "entry/src/main/ets/pages/activity1",
        "isUserCreateStack": false
      });
      v2 = {
        "style": null,
        "content": null
      };
      v3 = {
        "scrollEffectOpts": {
          "enableScrollEffect": true,
          "scrollEffectType": ScrollEffectType.GRADUAL_BLUR,
          "blurEffectiveStartOffset": LengthMetrics.vp(0),
          "blurEffectiveEndOffset": LengthMetrics.vp(20)
        },
        "originalStyle": null,
        "scrollEffectStyle": null
      };
      v4 = {
        "backgroundStyle": {
          "backgroundColor": {
            "id": 125829129,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          }
        },
        "contentStyle": null
      };
      v5 = {
        "titleStyle": {
          "mainTitleColor": {
            "id": 125830982,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "subTitleColor": {
            "id": 125830983,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          }
        },
        "menuStyle": {
          "backgroundColor": {
            "id": 125831008,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "iconColor": {
            "id": 125830991,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          }
        },
        "backIconStyle": {
          "backgroundColor": {
            "id": 125831008,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "iconColor": {
            "id": 125830991,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          }
        }
      };
      v4.contentStyle = v5;
      v3.originalStyle = v4;
      v4 = {
        "backgroundStyle": {
          "backgroundColor": {
            "id": 125829131,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          }
        },
        "contentStyle": null
      };
      v4.contentStyle = {
        "titleStyle": {
          "mainTitleColor": {
            "id": 125830982,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "subTitleColor": {
            "id": 125830983,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          }
        },
        "menuStyle": {
          "backgroundColor": {
            "id": 125831008,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "iconColor": {
            "id": 125830991,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          }
        },
        "backIconStyle": {
          "backgroundColor": {
            "id": 125831008,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "iconColor": {
            "id": 125830991,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          }
        }
      };
      v3.scrollEffectStyle = v4;
      v2.style = v3;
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
            "label": "刷新",
            "icon": "resources/base/media/arrow_clockwise.svg",
            "isEnabled": true,
            "action": function () {
              local_1_0.fetchAllActivities();
              local_1_0.fetchSeats();
              local_1_0.checkLoginStatus();
            }
          }
        }]
      };
      v2.content = v3;
      HdsNavigation.titleBar(v2);
    }, HdsNavigation);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.backgroundColor({
        "id": 125831004,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.BOTTOM]);
      Column.bindSheet(local_1_0.isRegisterSheetShow, {
        "builder": function () {
          local_1_0.RegistrationFormSheet();
        }
      }, {
        "preferType": SheetType.BOTTOM,
        "detents": [SheetSize.FIT_CONTENT],
        "dragBar": true,
        "showClose": true,
        "title": {
          "title": "活动报名",
          "subtitle": "查看活动详情并报名"
        },
        "onWillDismiss": function () {
          local_1_0.isRegisterSheetShow = false;
          local_1_0.registrationType = null;
          local_1_0.showCustomAuth = false;
          local_1_0.authErrorMessage = "";
          local_1_0.clearPasswordFields();
          local_1_0.resetControllerForm();
          local_1_0.resetPilotForm();
          local_1_0.selectedActivity = null;
          return true;
        }
      });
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
            Row.create();
            Row.width("100%");
            Row.alignItems(VerticalAlign.Center);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("活动列表");
            Text.fontSize(24);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.layoutWeight(1);
            Text.margin({
              "top": 10,
              "bottom": 10,
              "left": 10
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("↻");
            Button.width(40);
            Button.height(40);
            Button.margin({
              "right": 10
            });
            Button.fontSize(20);
            Button.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.backgroundColor({
              "id": 125831008,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.borderRadius(20);
            Button.onClick(function () {
              local_1_0.fetchAllActivities();
              local_1_0.fetchSeats();
              local_1_0.checkLoginStatus();
            });
          }, Button);
          Button.pop();
          Row.pop();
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
            local_1_0.forEachUpdateFunction(p0, local_1_0.activities, function (p0) {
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
              }, Button);
              Button.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                let v2;
                Button.createWithLabel("报名");
                Button.layoutWeight(1);
                Button.margin({
                  "left": 5
                });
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
              }, Button);
              Button.pop();
              Row.pop();
              Column.pop();
            }, function (p0) {
              return p0.id;
            }, false, false);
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
  "pagePath": "pages/activity1",
  "pageFullPath": "entry/src/main/ets/pages/activity1",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
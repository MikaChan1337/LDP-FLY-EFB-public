/*
* class name:L&entry/src/main/ets/entryability/EntryAbility&;
* Source code created from a .abc file.
*/
import AbilityConstant from "@ohos:app.ability.AbilityConstant";
import ConfigurationConstant from "@ohos:app.ability.ConfigurationConstant";
import { GlobalContext } from "@normalized:N&&&entry/src/main/ets/common/GlobalContext&";
import UIAbility from "@ohos:app.ability.UIAbility";
import abilityAccessCtrl from "@ohos:abilityAccessCtrl";
import bundleManager from "@ohos:bundle.bundleManager";
import calendarManager from "@ohos:calendarManager";
import commonEventManager from "@ohos:commonEventManager";
import dataPreferences from "@ohos:data.preferences";
import deviceInfo from "@ohos:deviceInfo";
import hiAppEvent from "@ohos:hiviewdfx.hiAppEvent";
import hilog from "@ohos:hilog";
import { holdStatusBar } from "@normalized:N&&&entry/src/main/ets/utils/StatusBarUtil&";
import http from "@ohos:net.http";
import { loadStatusBar } from "@normalized:N&&&entry/src/main/ets/utils/StatusBarUtil&";
import notificationManager from "@ohos:notificationManager";
import pushService from "@hms:core.push.pushService";
import router from "@ohos:router";
import statusBarManager from "@hms:pcService.statusBarManager";
import wantConstant from "@ohos:app.ability.wantConstant";
import window from "@ohos:window";
let appCalendar, calendarMgr, mContext;
let local_0_0, local_0_1, local_0_2, local_0_3, local_0_4;
export async function ensureCalendarReady(p0) {
  let v0, v3, v6, v7, v9, v12;
  if (appCalendar) {
    return true;
  }
  try {
    mContext = p0;
    v3 = ["ohos.permission.READ_CALENDAR", "ohos.permission.WRITE_CALENDAR"];
    v6 = abilityAccessCtrl.createAtManager();
    v7 = bundleManager.getBundleInfoForSelfSync(bundleManager.BundleFlag.GET_BUNDLE_INFO_WITH_APPLICATION).appInfo.accessTokenId;
    v9 = v3[Symbol.iterator]();
    do {
      v12 = v9.next();
      if (v12.done) {
        calendarMgr = calendarManager.getCalendarManager(p0);
        v0 = await calendarMgr.createCalendar({
          "name": "LDP FLY EFB",
          "type": calendarManager.CalendarType.LOCAL,
          "displayName": "LDP FLY EFB 活动日历"
        });
        await v0.setConfig({
          "enableReminder": true,
          "color": "#4A90E2"
        });
        appCalendar = v0;
        return true;
      }
      v12 = v6.checkAccessTokenSync(v7, v12.value);
    } while (v12 === abilityAccessCtrl.GrantStatus.PERMISSION_GRANTED);
    if (v9.return != undefined) {
      v9.return();
    }
    {
      v0 = await v6.requestPermissionsFromUser(p0, v3);
      if (v0.authResults.length !== v3.length || !v0.authResults.every(function (p0) {
        return p0 === 0;
      })) {
        hilog.info(local_0_1, "testTag", "用户未授予日历权限");
        return false;
      }
    }
    calendarMgr = calendarManager.getCalendarManager(p0);
    v0 = await calendarMgr.createCalendar({
      "name": "LDP FLY EFB",
      "type": calendarManager.CalendarType.LOCAL,
      "displayName": "LDP FLY EFB 活动日历"
    });
    await v0.setConfig({
      "enableReminder": true,
      "color": "#4A90E2"
    });
    appCalendar = v0;
    return true;
  } catch (catchAcc) {
    // asm 1581-1708: handler reached only by exception
    hilog.error(local_0_1, "testTag", "日历初始化失败: " + catchAcc.code + ", " + catchAcc.message + "");
    return false;
  }
}export function myShowUiAbility() {
  if (local_0_0) {
    local_0_0.showAbility().then(function () {
      hilog.info(0, "testTag", "Succeeded in myShowUiAbility.");
    }).catch(function (p0) {
      let v4 = JSON.stringify(p0) ?? "";
      hilog.error(0, "testTag", "Failed to load myShowUiAbility. Cause: %{public}s", v4);
    });
  }
}
local_0_4 = function () {
  hilog.info(local_0_1, "testTag", "设备类型: %{public}s", deviceInfo.deviceType);
  switch (deviceInfo.deviceType) {
    case "pc":
    case "2in1":
      hilog.info(local_0_1, "testTag", "PC/2in1设备，启用托盘");
      return true;
    case "tablet":
      hilog.info(local_0_1, "testTag", "平板设备，需要在onCreate中异步检查自由窗口模式");
      return true;
    default:
      hilog.info(local_0_1, "testTag", "非PC/2in1/平板设备，不启用托盘");
      return false;
  }
};
local_0_1 = 0;
calendarMgr = null;
mContext = null;
appCalendar = undefined;
local_0_0 = undefined;
local_0_2 = false;
export function onStatusBarIconClick(p0) {
  if (p0.data && p0.data.iconClickType === "leftClick") {
    myShowUiAbility();
  }
}
local_0_3 = null;
if (!local_0_2 /*subscriberCreated*/) {
  local_0_2 = true;
  commonEventManager.createSubscriber({
    "events": ["BackgroundAbility_onPrepareToTerminate_event"]
  }, function (p0, p1) {
    if (p0) {
      hilog.error(0, "testTag", "Failed to create subscriber. Code is " + p0.code + ", message is " + p0.message + "");
      local_0_2 = false;
      return;
    }
    hilog.info(0, "testTag", "Succeeded in creating subscriber.");
    local_0_3 = p1;
    if (local_0_3 /*subscriber*/ === null) {
      hilog.error(0, "testTag", "Need create subscriber");
    } else {
      commonEventManager.subscribe(local_0_3 /*subscriber*/, function (p0) {
        if (p0) {
          hilog.error(0, "testTag", "Failed to subscribe common event. Code is " + p0.code + ", message is " + p0.message + "");
          return;
        }
        hilog.info(0, "testTag", "收到BackgroundAbility终止事件");
        statusBarManager.removeFromStatusBar(local_0_0);
        setTimeout(function () {
          if (local_0_0) {
            local_0_0.terminateSelf();
          }
        }, 200);
        return;
      });
    }
    return;
  });
}
export default class EntryAbility extends UIAbility {
  constructor(p0) {
    let v0 = super(...arguments);
    v0.launchTime = 0;
    return v0;
  }
  onPrepareToTerminate() {
    hilog.info(0, "testTag", "%{public}s", "EntryAbility onPrepareToTerminate");
    this.context.hideAbility().then(function () {
      hilog.info(0, "testTag", "entry hideAbility success");
    }).catch(function (p0) {
      hilog.error(0, "testTag", "hideAbility fail, err: " + JSON.stringify(p0) + "");
    });
    return true;
  }
  async onCreate(p0, p1) {
    let v0, v3 /*hilog*/, acc;
    let local_1_0 = this;
    local_1_0.launchTime = new Date().getTime();
    try {
      local_1_0.context.getApplicationContext().setColorMode(ConfigurationConstant.ColorMode.COLOR_MODE_NOT_SET);
    } catch (catchAcc) {
      hilog.error(local_0_1, "testTag", "Failed to set colorMode. Cause: %{public}s", JSON.stringify(catchAcc));
    }
    local_0_0 = local_1_0.context;
    hilog.info(local_0_1, "testTag", "%{public}s", "Ability onCreate");
    GlobalContext.initContext(local_1_0.context);
    local_1_0.handleShortcut(p0);
    local_1_0.handleDeepLink(p0);
    local_1_0.context.setMissionContinueState(AbilityConstant.ContinueState.INACTIVE, function (p0) {
      hilog.info(local_0_1, "testTag", "setMissionContinueState INACTIVE result: %{public}s", JSON.stringify(p0));
    });
    try {
      v0 = await pushService.getToken();
      AppStorage.setOrCreate("push_token", v0);
      local_1_0.uploadTokenToServer(v0);
      hilog.info(local_0_1, "testTag", "推送令牌获取成功: %{public}s", v0);
    } catch (catchAcc) {
      hilog.error(local_0_1, "testTag", "获取推送令牌失败，错误码: %{public}d, 错误信息: %{public}s", catchAcc.code, catchAcc.message);
    }
    try {
      if (!(await notificationManager.isNotificationEnabled())) {
        notificationManager.requestEnableNotification(local_1_0.context).then(function () {
          hilog.info(local_0_1, "testTag", "通知权限已授予");
        }).catch(function (p0) {
          if (p0.code === 1600004) {
            hilog.warn(local_0_1, "testTag", "用户拒绝了通知权限");
          } else {
            hilog.error(local_0_1, "testTag", "请求通知权限失败: %{public}s", p0.message);
          }
        });
      }
    } catch (catchAcc) {
      hilog.error(local_0_1, "testTag", "检查通知权限失败: %{public}s", catchAcc.message);
    }
    local_1_0.subscribeLaunchTimeEvent();
    if (local_0_4()) {
      if (deviceInfo.deviceType === "tablet") {
        try {
          v3 = (await window.getLastWindow(local_1_0.context)).isInFreeWindowMode();
          hilog.info(local_0_1, "testTag", "平板设备，自由窗口模式: %{public}s", v3 ? "是" : "否");
          if (!v3) {
            hilog.info(local_0_1, "testTag", "平板设备不在自由窗口模式，跳过托盘初始化");
            return undefined;
          }
        } catch (catchAcc) {
          hilog.error(local_0_1, "testTag", "检查自由窗口模式失败: %{public}s", JSON.stringify(catchAcc));
          return undefined;
        }
      }
      hilog.info(local_0_1, "testTag", "开始初始化托盘功能");
      acc = loadStatusBar(local_1_0.context).then(function () {
        setTimeout(function () {
          statusBarManager.on("statusBarIconClick", onStatusBarIconClick);
          setTimeout(function () {
            holdStatusBar(local_1_0.context).then(function () {
              hilog.info(local_0_1, "testTag", "托盘功能已启动");
            }).catch(function (p0) {
              hilog.error(local_0_1, "testTag", "启动后台Ability失败: %{public}s", JSON.stringify(p0));
            });
          }, 200);
        }, 500);
      });
      acc.catch(function (p0) {
        hilog.error(local_0_1, "testTag", "加载状态栏失败: %{public}s", JSON.stringify(p0));
      });
    } else {
      hilog.info(local_0_1, "testTag", "当前设备不支持托盘功能，跳过初始化");
    }
    return undefined;
  }
  subscribeLaunchTimeEvent() {
    hiAppEvent.addWatcher({
      "name": "LaunchTimeWatcher",
      "appEventFilters": [{
        "domain": hiAppEvent.domain.OS,
        "names": [hiAppEvent.event.APP_LAUNCH]
      }],
      "onReceive": function (p0, p1) {
        let v3, v9 /*DOMAIN*/;
        hilog.info(local_0_1, "testTag", "HiAppEvent 接收回调: domain=" + p0 + "");
        for (v3 of p1) {
          hilog.info(local_0_1, "testTag", "HiAppEvent 事件名称=" + v3.name + "");
          v3 = v3.appEventInfos[Symbol.iterator]();
          while (true) {
            v9 = v3.next();
            if (v9.done) break;
            v9 = v9.value;
            hilog.info(local_0_1, "testTag", "HiAppEvent 事件信息=" + JSON.stringify(v9) + "");
            if (v9.params && v9.params.animation_finish_time) {
              v9 = "动画完成时间: " + v9.params.animation_finish_time + "ms";
              hilog.info(local_0_1, "testTag", v9);
            }
          }
        }
      }
    });
  }
  onNewWant(p0, p1) {
    hilog.info(local_0_1, "testTag", "%{public}s", "Ability onNewWant");
    this.handleFloatBallNavigation(p0);
    this.handleShortcut(p0);
    this.handleDeepLink(p0);
  }
  handleFloatBallNavigation(p0) {
    let local_1_1, local_1_2, local_1_3;
    let local_1_0 = p0 == null ? undefined : p0.parameters === null || p0.parameters === undefined ? undefined : p0.parameters.targetPage;
    if (local_1_0 && p0.parameters) {
      hilog.info(local_0_1, "testTag", "接收到闪控球页面跳转请求: %{public}s", local_1_0);
      local_1_1 = p0.parameters.flightNumber || "";
      local_1_2 = p0.parameters.departureAirport || "";
      local_1_3 = p0.parameters.destinationAirport || "";
      hilog.info(local_0_1, "testTag", "航班信息 - 航班号: %{public}s, 起飞: %{public}s, 到达: %{public}s", local_1_1, local_1_2, local_1_3);
      setTimeout(function () {
        router.replaceUrl({
          "url": local_1_0,
          "params": {
            "flightNumber": local_1_1,
            "departureAirport": local_1_2,
            "destinationAirport": local_1_3
          }
        });
      }, 100);
    }
  }
  onContinue(p0) {
    hilog.info(local_0_1, "testTag", "onContinue called, wantParam: %{public}s", JSON.stringify(p0));
    p0[wantConstant.Params.SUPPORT_CONTINUE_SOURCE_EXIT_KEY] = false;
    p0[wantConstant.Params.SUPPORT_CONTINUE_PAGE_STACK_KEY] = false;
    return AbilityConstant.OnContinueResult.AGREE;
  }
  onWindowStageRestore(p0) {
    hilog.info(local_0_1, "testTag", "%{public}s", "Ability onWindowStageRestore");
    p0.loadContent("pages/FlightPlanPage", function (p0) {
      if (p0.code) {
        hilog.error(local_0_1, "testTag", "迁移后加载飞行计划页面失败：%{public}s", JSON.stringify(p0));
        return;
      }
      hilog.info(local_0_1, "testTag", "迁移后成功加载飞行计划页面");
      return;
    });
  }
  handleShortcut(p0) {
    let v0 = p0 == null ? undefined : p0.parameters === null || p0.parameters === undefined ? undefined : p0.parameters.shortCutKey;
    if (v0) {
      hilog.info(local_0_1, "testTag", "接收到快捷方式键: %{public}s", v0);
      if (v0 === "FlightPlanPage") {
        setTimeout(function () {
          router.replaceUrl({
            "url": "pages/FlightPlanPage"
          });
        }, 100);
      } else {
        hilog.info(local_0_1, "testTag", "未知快捷方式键: %{public}s", v0);
      }
    }
  }
  handleDeepLink(p0) {
    let local_1_0;
    let v4 /*hilog*/, v7 /*DOMAIN*/, v8, v11, v12, acc;
    let v0 /*hilog*/ = p0?.uri;
    if (v0) {
      try {
        v0 = v0.split("?");
        v4 = v0[0];
        v0 = v0[1] || "";
        if (v4 === "ldpflyefb://share/flightplan" || v4.includes("https://system.ldpfly.cn/hmos/flightplan")) {
          v0 = v0.split("&");
          v4 = null;
          v0 = v0[Symbol.iterator]();
          // asm 176-404: iterator over the query pairs, upper bound closed at label_404
          for (const pair of v0) {
            v8 = pair.split("=");
            v12 = v8[0];
            v8 = v8[1] || "";
            if (v12 === "data") {
              v4 = v8;
              break;
            }
          }
          if (v4) {
            v0 = decodeURIComponent(v4);
            this.saveReceivedFlightPlan(JSON.parse(v0));
            hilog.info(local_0_1, "testTag", "通过App Linking接收到飞行计划: %{public}s", v0);
            setTimeout(function () {
              router.replaceUrl({
                "url": "pages/FlightPlanPage"
              });
            }, 100);
          }
        } else if (v4.includes("https://system.ldpfly.cn/hmos/login")) {
          v7 = local_0_1;
          hilog.info(local_0_1, "testTag", "检测到登录二维码，导航到用户信息页面");
          v0 = v0.split("&");
          local_1_0 = null;
          v0 = v0[Symbol.iterator]();
          // asm 633-859: iterator over the query pairs, upper bound closed at label_859
          for (const pair of v0) {
            v7 = pair.split("=");
            v11 = v7[0];
            v7 = v7[1] || "";
            if (v11 === "token") {
              local_1_0 = v7;
              break;
            }
          }
          setTimeout(function () {
            if (local_1_0) {
              router.replaceUrl({
                "url": "pages/UserProfilePage",
                "params": {
                  "loginToken": local_1_0
                }
              });
            } else {
              router.replaceUrl({
                "url": "pages/UserProfilePage"
              });
            }
          }, 100);
        } else if (v4 === "ldpflyefb://flightplan") {
          hilog.info(local_0_1, "testTag", "检测到直接打开飞行计划页面的深度链接，导航到FlightPlanPage");
          setTimeout(function () {
            router.replaceUrl({
              "url": "pages/FlightPlanPage"
            });
          }, 100);
        } else if (v4 === "ldpflyefb://open") {
          hilog.info(local_0_1, "testTag", "检测到打开应用的深度链接，导航到Index");
          setTimeout(function () {
            router.replaceUrl({
              "url": "pages/Index"
            });
          }, 100);
        } else if (v4 === "ldpflyefb://activity") {
          hilog.info(local_0_1, "testTag", "检测到打开活动页面的深度链接，导航到ActivityPage");
          setTimeout(function () {
            router.replaceUrl({
              "url": "pages/activity"
            });
          }, 100);
        }
      } catch (catchAcc) {
        hilog.error(local_0_1, "testTag", "解析App Linking URL失败: %{public}s", catchAcc.message);
      }
    }
  }
  async saveReceivedFlightPlan(p0) {
    let v5 /*dataPreferences*/, v6 /*DOMAIN*/, acc;
    try {
      v5 = await dataPreferences.getPreferences(this.context, "FlightPlan");
      v6 = JSON.parse((await v5.get("currentFlightPlan", "{}")).toString());
      acc = {
        "id": v6.id || Date.now().toString(),
        "flightNumber": p0.flightNumber || v6.flightNumber,
        "departure": p0.departure || v6.departure,
        "destination": p0.destination || v6.destination,
        "aircraft": p0.aircraft || v6.aircraft,
        "altitude": p0.altitude || v6.altitude,
        "speed": p0.speed || v6.speed,
        "route": p0.route || v6.route,
        "remarks": p0.remarks || v6.remarks,
        "createdAt": v6.createdAt || new Date().toLocaleString("zh-CN", {
          "year": "numeric",
          "month": "2-digit",
          "day": "2-digit",
          "hour": "2-digit",
          "minute": "2-digit"
        })
      };
      await v5.put("currentFlightPlan", JSON.stringify(acc));
      await v5.flush();
      hilog.info(local_0_1, "testTag", "通过App Linking成功保存飞行计划");
    } catch (catchAcc) {
      hilog.error(local_0_1, "testTag", "保存飞行计划失败: %{public}s", catchAcc.message);
    }
    return undefined;
  }
  uploadTokenToServer(p0, p1) {
    let v0 /*hilog*/, v3 /*DOMAIN*/, v5 /*DOMAIN*/, v7, acc;
    hilog.info(local_0_1, "testTag", "开始上传令牌到服务器");
    v0 = http.createHttp();
    hilog.info(local_0_1, "testTag", "设备ID: %{public}s", deviceInfo.productModel || "unknown");
    hilog.info(local_0_1, "testTag", "令牌: %{public}s", p0);
    if (p1) {
      hilog.info(local_0_1, "testTag", "关联呼号: %{public}s", p1);
    }
    hilog.info(local_0_1, "testTag", "设备信息 - 市场名称: %{public}s", deviceInfo.marketName || "unknown");
    if (!deviceInfo.productModel && !"unknown" || (deviceInfo.productModel || "unknown") === "unknown") {
      hilog.error(local_0_1, "testTag", "无效设备ID: %{public}s", deviceInfo.productModel || "unknown");
      return;
    }
    v3 = {
      "url": "https://system.ldpfly.cn/hmos/pushtoken.php",
      "method": http.RequestMethod.POST,
      "header": {
        "Content-Type": "application/json",
        "Device-ID": deviceInfo.productModel || "unknown"
      },
      "extraData": null
    };
    v3.extraData = JSON.stringify({
      "token": p0,
      "deviceModel": deviceInfo.marketName || "unknown",
      "callsign": p1 || ""
    });
    v3 = JSON.stringify(v3);
    hilog.info(local_0_1, "testTag", "发送请求参数: %{public}s", v3);
    v5 = {
      "method": http.RequestMethod.POST,
      "header": {
        "Content-Type": "application/json",
        "Device-ID": deviceInfo.productModel || "unknown"
      },
      "extraData": null
    };
    v7 = {
      "token": p0,
      "deviceModel": deviceInfo.marketName || "unknown",
      "callsign": null
    };
    if (!p1) {
      p1 = "";
    }
    v7.callsign = p1;
    v5.extraData = JSON.stringify(v7);
    v0 = v0.request("https://system.ldpfly.cn/hmos/pushtoken.php", v5);
    acc = v0.then(function (p0) {
      let v1 /*hilog*/;
      hilog.info(local_0_1, "testTag", "令牌上传响应状态: %{public}d", p0.responseCode);
      hilog.info(local_0_1, "testTag", "令牌上传响应头: %{public}s", JSON.stringify(p0.header));
      hilog.info(local_0_1, "testTag", "令牌上传响应数据: %{public}s", JSON.stringify(p0));
      if (p0.result) {
        hilog.info(local_0_1, "testTag", "令牌上传响应结果: %{public}s", p0.result.toString());
      }
      try {
        if (p0.result) {
          v1 = JSON.parse(p0.result.toString());
          if (v1.code === 200) {
            hilog.info(local_0_1, "testTag", "令牌上传成功");
          } else if (v1.code === 409) {
            hilog.info(local_0_1, "testTag", "服务器上已存在令牌，无需重新上传");
          } else {
            hilog.error(local_0_1, "testTag", "令牌上传失败，服务器消息: %{public}s", v1.message);
          }
        } else {
          hilog.error(local_0_1, "testTag", "响应结果为空或未定义");
        }
      } catch (catchAcc) {
        hilog.error(local_0_1, "testTag", "解析服务器响应失败: %{public}s", catchAcc.message);
      }
    });
    acc.catch(function (p0) {
      hilog.error(local_0_1, "testTag", "令牌上传失败: %{public}s", "错误码: " + p0.code + ", 错误消息: " + p0.message + "");
    });
    return;
  }
  onWindowStageCreate(p0) {
    let local_1_0 = this;
    hilog.info(local_0_1, "testTag", "%{public}s", "Ability onWindowStageCreate");
    p0.loadContent("pages/Index", function (p0) {
      let v0 /*hilog*/, v1;
      if (p0.code) {
        hilog.error(local_0_1, "testTag", "加载内容失败: %{public}s", JSON.stringify(p0));
        return;
      }
      hilog.info(local_0_1, "testTag", "内容加载成功");
      v0 = new Date().getTime() - local_1_0.launchTime;
      v1 = local_1_0.formatTime(v0);
      v0 = "应用程序总启动时间: " + v0 + "ms (" + v1 + ")";
      hilog.info(local_0_1, "testTag", v0);
      return;
    });
  }
  formatTime(p0) {
    let v0 = Math.floor(p0 / 1000);
    let v1 = Math.floor(v0 / 3600);
    let v3 = Math.floor(v0 % 3600 / 60);
    v0 %= 60;
    v1 = v1.toString();
    v1 = "" + v1.padStart.call(v1, 2, "0") + ":";
    v3 = v3.toString();
    v1 = v1 + v3.padStart.call(v3, 2, "0") + ":";
    v0 = v0.toString();
    return v1 + v0.padStart.call(v0, 2, "0") + "." + (p0 % 1000).toString().padStart(3, "0") + "";
  }
  onDestroy() {
    hilog.info(local_0_1, "testTag", "%{public}s", "Ability onDestroy");
  }
  onWindowStageDestroy() {
    hilog.info(local_0_1, "testTag", "%{public}s", "Ability onWindowStageDestroy");
  }
  onForeground() {
    hilog.info(local_0_1, "testTag", "%{public}s", "Ability onForeground");
  }
  onBackground() {
    hilog.info(local_0_1, "testTag", "%{public}s", "Ability onBackground");
  }
}
export { appCalendar };
export { calendarMgr };
export { mContext };
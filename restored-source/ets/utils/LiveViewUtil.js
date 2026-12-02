/*
* class name:L&entry/src/main/ets/utils/LiveViewUtil&;
* Source code created from a .abc file.
*/
import { LiveDataService } from "@normalized:N&&&entry/src/main/ets/utils/LiveDataService&";
import deviceInfo from "@ohos:deviceInfo";
import hilog from "@ohos:hilog";
import http from "@ohos:net.http";
import liveViewManager from "@hms:core.liveview.liveViewManager";
import wantAgent from "@ohos:app.ability.wantAgent";
let local_0_0 = 0;
export class LiveViewController {
  static selectedPilot = null;
  static deviceId = "";
  static wantAgentInstance = null;
  static TEMPLATE_ID = "flight_live_view_template";
  static activityId = 0;
  static START_LIVE_VIEW_PUSH_API = "https://system.ldpfly.cn/hmos/startLiveViewPush.php";
  static UPDATE_LIVE_VIEW_PUSH_API = "https://system.ldpfly.cn/hmos/updateLiveViewPush.php";
  static END_LIVE_VIEW_PUSH_API = "https://system.ldpfly.cn/hmos/endLiveViewPush.php";
  static ONLINE_PILOTS_API = "https://system.ldpfly.cn/hmos/OnlinePilots.php";
  constructor() {}
  static setSelectedPilot(p0) {
    LiveViewController.selectedPilot = p0;
    LiveViewController.deviceId = deviceInfo.productModel || "unknown_device";
    hilog.info(local_0_0, "LiveViewController", "Selected pilot: " + p0.callsign + ", Device ID: " + LiveViewController.deviceId + "");
  }
  static setActivityId(p0) {
    LiveViewController.activityId = p0;
  }
  static getDeviceId() {
    hilog.info(local_0_0, "LiveViewController", "Getting device ID: " + LiveViewController.deviceId + "");
    return LiveViewController.deviceId;
  }
  static async startLiveView() {
    let v0, v3 /*LiveViewController*/, v4 /*LiveDataService*/;
    hilog.info(local_0_0, "LiveViewController", "Starting live view");
    if (!LiveViewController.selectedPilot) {
      hilog.error(local_0_0, "LiveViewController", "请先选择一个飞行员");
      throw new Error("请先选择一个飞行员");
    }
    if (!(await LiveViewController.isLiveViewEnabled())) {
      hilog.error(local_0_0, "LiveViewController", "Live view is disabled.");
      throw new Error("Live view is disabled.");
    }
    await LiveViewController.buildWantAgent();
    v3 = LiveViewController.convertPilotToFlightData(LiveViewController.selectedPilot);
    hilog.info(local_0_0, "LiveViewController", "Converted flight data: " + JSON.stringify(v3) + "");
    v4 = LiveViewController.getDeviceId();
    if (!v4) {
      throw new Error("设备ID获取失败");
    }
    try {
      v0 = await LiveDataService.fetchPushToken(v4);
      v4 = v0;
      if (!v0) {
        throw new Error("未能获取到推送令牌");
      }
      try {
        v0 = await LiveViewController.getAuthorizationToken();
        if (!v0) {
          throw new Error("未能获取到授权令牌");
        }
        LiveViewController.activityId = parseInt(Date.now().toString().slice(-9));
        await LiveViewController.startRemoteLiveViewViaPushKit(v4, v3, LiveViewController.activityId, v0);
        hilog.info(local_0_0, "LiveViewController", "Creating local live view");
        return await LiveDataService.createRemoteLiveView(LiveViewController.deviceId, v3);
      } catch (catchAcc) {
        hilog.error(local_0_0, "LiveViewController", "获取JWT令牌失败: " + catchAcc.message + "");
        throw new Error("获取授权令牌失败: " + catchAcc.message);
      }
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveViewController", "获取Push Token失败: " + catchAcc.message + "");
      throw new Error("获取推送令牌失败: " + catchAcc.message);
    }
  }
  static async updateLiveView() {
    let v0, v3 /*LiveViewController*/, v4 /*LiveDataService*/;
    hilog.info(local_0_0, "LiveViewController", "Updating live view");
    if (!LiveViewController.selectedPilot) {
      hilog.error(local_0_0, "LiveViewController", "没有选中的飞行员");
      throw new Error("没有选中的飞行员");
    }
    hilog.info(local_0_0, "LiveViewController", "Fetching latest flight data from OnlinePilots.php");
    v0 = await LiveViewController.fetchFlightDataFromOnlinePilots();
    v3 = v0;
    hilog.info(local_0_0, "LiveViewController", "Fetched flight data: " + JSON.stringify(v0) + "");
    v4 = LiveViewController.getDeviceId();
    if (!v4) {
      throw new Error("设备ID获取失败");
    }
    try {
      v0 = await LiveDataService.fetchPushToken(v4);
      v4 = v0;
      if (!v0) {
        throw new Error("未能获取到推送令牌");
      }
      try {
        v0 = await LiveViewController.getAuthorizationToken();
        if (!v0) {
          throw new Error("未能获取到授权令牌");
        }
        await LiveViewController.updateRemoteLiveViewViaPushKit(v4, v3, LiveViewController.activityId, v0);
        return await LiveDataService.updateRemoteLiveView(LiveViewController.deviceId, v3);
      } catch (catchAcc) {
        hilog.error(local_0_0, "LiveViewController", "获取JWT令牌失败: " + catchAcc.message + "");
        throw new Error("获取授权令牌失败: " + catchAcc.message);
      }
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveViewController", "获取Push Token失败: " + catchAcc.message + "");
      throw new Error("获取推送令牌失败: " + catchAcc.message);
    }
  }
  static async endLiveView() {
    let v0 /*hilog*/, v3 /*LiveDataService*/;
    hilog.info(local_0_0, "LiveViewController", "Ending live view");
    if (!LiveViewController.deviceId) {
      hilog.error(local_0_0, "LiveViewController", "设备ID未获取");
      throw new Error("设备ID未获取");
    }
    v3 = LiveViewController.getDeviceId();
    if (!v3) {
      throw new Error("设备ID获取失败");
    }
    try {
      v0 = await LiveDataService.fetchPushToken(v3);
      v3 = v0;
      if (!v0) {
        throw new Error("未能获取到推送令牌");
      }
      try {
        v0 = await LiveViewController.getAuthorizationToken();
        if (!v0) {
          throw new Error("未能获取到授权令牌");
        }
        await LiveViewController.endRemoteLiveViewViaPushKit(v3, LiveViewController.activityId, v0);
        if (LiveViewController.wantAgentInstance) {
          try {
            hilog.info(local_0_0, "LiveViewController", "Cancelling wantAgent");
            await wantAgent.cancel(LiveViewController.wantAgentInstance);
            LiveViewController.wantAgentInstance = null;
            hilog.info(local_0_0, "LiveViewController", "WantAgent cancelled successfully");
          } catch (catchAcc) {
            hilog.error(local_0_0, "LiveViewController", "Failed to cancel wantAgent: " + catchAcc.message + "");
          }
        }
        try {
          await LiveViewController.stopLiveView();
          hilog.info(local_0_0, "LiveViewController", "Local live view stopped successfully");
        } catch (catchAcc) {
          hilog.error(local_0_0, "LiveViewController", "Failed to stop local live view: " + catchAcc.message + "");
        }
        hilog.info(local_0_0, "LiveViewController", "Ending remote live view");
        return await LiveDataService.endRemoteLiveView(LiveViewController.deviceId);
      } catch (catchAcc) {
        hilog.error(local_0_0, "LiveViewController", "获取JWT令牌失败: " + catchAcc.message + "");
        throw new Error("获取授权令牌失败: " + catchAcc.message);
      }
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveViewController", "获取Push Token失败: " + catchAcc.message + "");
      throw new Error("获取推送令牌失败: " + catchAcc.message);
    }
  }
  static convertPilotToFlightData(p0) {
    let acc;
    hilog.info(local_0_0, "LiveViewController", "Converting pilot to flight data: " + p0.callsign + "");
    acc = {
      "flightNumber": p0.callsign,
      "altitude": p0.altitude,
      "speed": p0.groundSpeed,
      "origin": p0.departureAirport || "未知",
      "destination": p0.destinationAirport || "未知",
      "originName": "出发机场",
      "destinationName": "到达机场",
      "statusCode": 1,
      "statusText": "飞行中"
    };
    hilog.info(local_0_0, "LiveViewController", "Converted flight data: " + JSON.stringify(acc) + "");
    return acc;
  }
  static async isLiveViewEnabled() {
    let v0;
    try {
      hilog.info(local_0_0, "LiveViewController", "Checking if live view is enabled");
      v0 = await liveViewManager.isLiveViewEnabled();
      hilog.info(local_0_0, "LiveViewController", "Live view enabled status: " + v0 + "");
      return v0;
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveViewController", "Failed to check live view status: " + catchAcc.message + "");
      return false;
    }
  }
  static async buildWantAgent() {
    let v3 /*hilog*/, v4 /*LiveViewController*/, v5 /*DOMAIN*/;
    try {
      hilog.info(local_0_0, "LiveViewController", "Building WantAgent");
      v3 = {
        "wants": null,
        "operationType": null,
        "requestCode": 0,
        "wantAgentFlags": null
      };
      v4 = [];
      v5 = {
        "bundleName": "com.example.ldpflyefb",
        "abilityName": "EntryAbility",
        "moduleName": "entry",
        "parameters": null
      };
      v5.parameters = {
        "targetPage": "map",
        "flightNo": (LiveViewController.selectedPilot === null || LiveViewController.selectedPilot === undefined ? undefined : LiveViewController.selectedPilot.callsign)
          || "",
        "departure": (LiveViewController.selectedPilot === null || LiveViewController.selectedPilot === undefined ? undefined : LiveViewController.selectedPilot.departureAirport)
          || "",
        "destination": (LiveViewController.selectedPilot === null || LiveViewController.selectedPilot === undefined ? undefined : LiveViewController.selectedPilot.destinationAirport)
          || ""
      };
      v4[0] = v5;
      v3.wants = v4;
      v3.operationType = wantAgent.OperationType.START_ABILITY;
      v3.wantAgentFlags = [wantAgent.WantAgentFlags.UPDATE_PRESENT_FLAG];
      hilog.info(local_0_0, "LiveViewController", "WantAgent info: " + JSON.stringify(v3) + "");
      LiveViewController.wantAgentInstance = await wantAgent.getWantAgent(v3);
      hilog.info(local_0_0, "LiveViewController", "WantAgent created successfully");
      return undefined;
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveViewController", "Failed to create WantAgent: " + catchAcc.message + "");
      throw new Error("WantAgent创建失败: " + catchAcc.message + "");
    }
  }
  static getWantAgent() {
    hilog.info(local_0_0, "LiveViewController", "Getting WantAgent instance: " + (LiveViewController.wantAgentInstance !== null) + "");
    return LiveViewController.wantAgentInstance;
  }
  static buildCapsuleData(p0) {
    let v0 /*hilog*/;
    hilog.info(local_0_0, "LiveViewController", "Building capsule data for flight: " + p0.flightNumber + "");
    v0 = {
      "type": 1,
      "status": 1,
      "icon": "icon.png",
      "bgColor": "#FF0A59F7",
      "backgroundColor": "#FF0A59F7",
      "title": "飞行中",
      "content": p0.flightNumber
    };
    hilog.info(local_0_0, "LiveViewController", "Built capsule data: " + JSON.stringify(v0) + "");
    return v0;
  }
  static convertCapsuleForPushKit(p0) {
    let v0 /*hilog*/;
    hilog.info(local_0_0, "LiveViewController", "Converting capsule data for Push Kit");
    if (p0 && p0.type && p0.status && p0.icon !== undefined && p0.bgColor) {
      if (!p0.title) {
        hilog.error(local_0_0, "LiveViewController", "" + "胶囊数据不完整" + ". Capsule data: " + JSON.stringify(p0) + "");
        throw new Error("胶囊数据不完整");
      }
      if (p0.type !== 1 && p0.type !== 2) {
        hilog.error(local_0_0, "LiveViewController", "" + "胶囊类型必须为1或2" + ". Type: " + p0.type + "");
        throw new Error("胶囊类型必须为1或2");
      }
      if (!new RegExp("^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{8})$").test(p0.bgColor)) {
        hilog.error(local_0_0, "LiveViewController", "" + "背景颜色格式必须为#RRGGBB或#AARRGGBB" + ". Color: " + p0.bgColor + "");
        throw new Error("背景颜色格式必须为#RRGGBB或#AARRGGBB");
      }
      v0 = {
        "type": p0.type,
        "status": p0.status,
        "icon": p0.icon || "flight_icon.png",
        "bgColor": p0.bgColor,
        "title": p0.title,
        "content": p0.content
      };
      hilog.info(local_0_0, "LiveViewController", "Converted PushKit capsule data: " + JSON.stringify(v0) + "");
      return v0;
    }
    hilog.error(local_0_0, "LiveViewController", "" + "胶囊数据不完整" + ". Capsule data: " + JSON.stringify(p0) + "");
    throw new Error("胶囊数据不完整");
  }
  static async startRemoteLiveViewViaPushKit(p0, p1, p2, p3) {
    let v0, v3 /*hilog*/, v4 /*hilog*/;
    try {
      hilog.info(local_0_0, "LiveViewController", "Starting remote live view via PHP API. Activity ID: " + p2 + "");
      v3 = http.createHttp();
      v4 = {
        "token": p0,
        "flight_data": p1,
        "activity_id": p2,
        "authorization": p3
      };
      hilog.info(local_0_0, "LiveViewController", "Request data: " + JSON.stringify(v4) + "");
      v0 = await v3.request(LiveViewController.START_LIVE_VIEW_PUSH_API, {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json"
        },
        "extraData": JSON.stringify(v4)
      });
      hilog.info(local_0_0, "LiveViewController", "Start remote live view via PHP API response code: " + v0.responseCode + "");
      hilog.info(local_0_0, "LiveViewController", "Start remote live view via PHP API response: " + v0.result + "");
      v3 = JSON.parse(v0.result);
      hilog.info(local_0_0, "LiveViewController", "Parsed response: " + JSON.stringify(v3) + "");
      if (v3.success === false) {
        v3 = "PHP API Error: " + (v3.msg || v3.error || v3.code) + "";
        hilog.error(local_0_0, "LiveViewController", v3);
        throw new Error(v3);
      }
      if (v3.code && v3.code !== "80000000" && v3.code !== "200" && v3.code !== 200) {
        v3 = "PHP API Error: " + (v3.msg || v3.error || v3.code) + "";
        hilog.error(local_0_0, "LiveViewController", v3);
        throw new Error(v3);
      }
      hilog.info(local_0_0, "LiveViewController", "Remote live view started successfully via PHP API");
      return undefined;
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveViewController", "Failed to start remote live view via PHP API: " + catchAcc.message + "");
      hilog.error(local_0_0, "LiveViewController", "Stack trace: " + catchAcc.stack + "");
      throw new Error("通过PHP接口启动实况窗失败: " + catchAcc.message + "");
    }
  }
  static async updateRemoteLiveViewViaPushKit(p0, p1, p2, p3) {
    let v0, v3 /*hilog*/, v4 /*hilog*/;
    try {
      hilog.info(local_0_0, "LiveViewController", "Updating remote live view via PHP API. Activity ID: " + p2 + "");
      v3 = http.createHttp();
      v4 = {
        "token": p0,
        "flight_data": p1,
        "activity_id": p2,
        "authorization": p3
      };
      hilog.info(local_0_0, "LiveViewController", "Request data: " + JSON.stringify(v4) + "");
      v0 = await v3.request(LiveViewController.UPDATE_LIVE_VIEW_PUSH_API, {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json"
        },
        "extraData": JSON.stringify(v4)
      });
      hilog.info(local_0_0, "LiveViewController", "Update remote live view via PHP API response code: " + v0.responseCode + "");
      hilog.info(local_0_0, "LiveViewController", "Update remote live view via PHP API response: " + v0.result + "");
      v3 = JSON.parse(v0.result);
      hilog.info(local_0_0, "LiveViewController", "Parsed response: " + JSON.stringify(v3) + "");
      if (v3.success === false) {
        v3 = "PHP API Error: " + (v3.msg || v3.error || v3.code) + "";
        hilog.error(local_0_0, "LiveViewController", v3);
        throw new Error(v3);
      }
      if (v3.code && v3.code !== "80000000" && v3.code !== "200" && v3.code !== 200) {
        v3 = "PHP API Error: " + (v3.msg || v3.error || v3.code) + "";
        hilog.error(local_0_0, "LiveViewController", v3);
        throw new Error(v3);
      }
      hilog.info(local_0_0, "LiveViewController", "Remote live view updated successfully via PHP API");
      return undefined;
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveViewController", "Failed to update remote live view via PHP API: " + catchAcc.message + "");
      hilog.error(local_0_0, "LiveViewController", "Stack trace: " + catchAcc.stack + "");
      throw new Error("通过PHP接口更新实况窗失败: " + catchAcc.message + "");
    }
  }
  static async endRemoteLiveViewViaPushKit(p0, p1, p2) {
    let v0, v3 /*hilog*/, v4 /*hilog*/;
    try {
      hilog.info(local_0_0, "LiveViewController", "Ending remote live view via PHP API. Activity ID: " + p1 + "");
      v3 = http.createHttp();
      v4 = {
        "token": p0,
        "activity_id": p1,
        "authorization": p2
      };
      hilog.info(local_0_0, "LiveViewController", "Request data: " + JSON.stringify(v4) + "");
      v0 = await v3.request(LiveViewController.END_LIVE_VIEW_PUSH_API, {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json"
        },
        "extraData": JSON.stringify(v4)
      });
      hilog.info(local_0_0, "LiveViewController", "End remote live view via PHP API response code: " + v0.responseCode + "");
      hilog.info(local_0_0, "LiveViewController", "End remote live view via PHP API response: " + v0.result + "");
      v3 = JSON.parse(v0.result);
      hilog.info(local_0_0, "LiveViewController", "Parsed response: " + JSON.stringify(v3) + "");
      if (v3.success === false) {
        v3 = "PHP API Error: " + (v3.msg || v3.error || v3.code) + "";
        hilog.error(local_0_0, "LiveViewController", v3);
        throw new Error(v3);
      }
      if (v3.code && v3.code !== "80000000" && v3.code !== "200" && v3.code !== 200) {
        v3 = "PHP API Error: " + (v3.msg || v3.error || v3.code) + "";
        hilog.error(local_0_0, "LiveViewController", v3);
        throw new Error(v3);
      }
      hilog.info(local_0_0, "LiveViewController", "Remote live view ended successfully via PHP API");
      return undefined;
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveViewController", "Failed to end remote live view via PHP API: " + catchAcc.message + "");
      hilog.error(local_0_0, "LiveViewController", "Stack trace: " + catchAcc.stack + "");
      throw new Error("通过PHP接口结束实况窗失败: " + catchAcc.message + "");
    }
  }
  static async buildLocalLiveView(p0) {
    let v3, v4;
    let v2 /*LiveViewController*/ = LiveViewController.getWantAgent();
    if (!v2) {
      throw new Error("WantAgent未初始化");
    }
    v3 = {
      "id": 0,
      "event": "FLIGHT",
      "liveViewData": null
    };
    v4 = {
      "primary": null,
      "capsule": null
    };
    v4.primary = {
      "title": p0.flightNumber,
      "content": [{
        "text": "高度 "
      }, {
        "text": "" + p0.altitude + "",
        "textColor": "#FF0A59F7"
      }, {
        "text": " ft"
      }, {
        "text": " | "
      }, {
        "text": "速度 "
      }, {
        "text": "" + p0.speed + "",
        "textColor": "#FF0A59F7"
      }, {
        "text": " kts"
      }],
      "keepTime": 15,
      "backgroundType": liveViewManager.BackgroundType.SYS_BACKGROUND_FLIGHT_SUNSET,
      "clickAction": v2,
      "layoutData": {
        "layoutType": liveViewManager.LayoutType.LAYOUT_TYPE_FLIGHT,
        "spaceIcon": "flight_icon1.png",
        "firstTitle": p0.origin || "未知",
        "firstContent": p0.originName || "出发机场",
        "lastTitle": p0.destination || "未知",
        "lastContent": p0.destinationName || "到达机场",
        "additionalText": "数据来源于FSD服务器,仅供参考 | LDP FLY空天模拟飞行平台"
      }
    };
    v4.capsule = {
      "type": 1,
      "status": 1,
      "icon": "icon.png",
      "backgroundColor": "#FF0A59F7",
      "title": "飞行中",
      "content": p0.flightNumber
    };
    v3.liveViewData = v4;
    return v3;
  }
  static async updateLocalLiveView() {
    if (!(await LiveViewController.isLiveViewEnabled())) {
      throw new Error("Live view is disabled.");
    }
    if (!LiveViewController.selectedPilot) {
      throw new Error("没有选中的飞行员");
    }
    return await liveViewManager.updateLiveView(await LiveViewController.buildLocalLiveView(LiveViewController.convertPilotToFlightData(LiveViewController.selectedPilot)));
  }
  static async stopLiveView() {
    let v0, v3 /*liveViewManager*/;
    if (!(await LiveViewController.isLiveViewEnabled())) {
      throw new Error("Live view is disabled.");
    }
    if (!LiveViewController.selectedPilot) {
      throw new Error("没有选中的飞行员");
    }
    v3 = LiveViewController.convertPilotToFlightData(LiveViewController.selectedPilot);
    v0 = await LiveViewController.buildLocalLiveView(v3);
    v0.liveViewData.primary.title = "" + v3.flightNumber + " 已到达";
    v0.liveViewData.primary.content = [{
      "text": "航班已安全降落,"
    }, {
      "text": "感谢您的飞行"
    }];
    v0.liveViewData.primary.layoutData = {
      "layoutType": liveViewManager.LayoutType.LAYOUT_TYPE_FLIGHT,
      "spaceIcon": "flight_icon1.png",
      "firstTitle": v3.origin || "未知",
      "firstContent": v3.originName || "出发机场",
      "lastTitle": v3.destination || "未知",
      "lastContent": v3.destinationName || "到达机场",
      "additionalText": "数据来源于FSD服务器,仅供参考 | LDP FLY空天模拟飞行平台"
    };
    v0.liveViewData.capsule = {
      "type": 1,
      "status": 1,
      "icon": "icon.png",
      "backgroundColor": "#FF0A59F7",
      "title": "" + v3.flightNumber + " 已到达"
    };
    return await liveViewManager.stopLiveView(v0);
  }
  static async getAuthorizationToken() {
    let v0, v3 /*hilog*/;
    try {
      v0 = await http.createHttp().request("https://system.ldpfly.cn/hmos/getJwtToken.php", {
        "method": http.RequestMethod.GET,
        "header": {
          "Content-Type": "application/json"
        }
      });
      if (v0.responseCode === 200) {
        if (v0.result.trim().startsWith("<html") || v0.result.trim().startsWith("<!DOCTYPE")) {
          throw new Error("Server returned HTML error page instead of JSON");
        }
        v3 = JSON.parse(v0.result);
        if (v3.token) {
          return v3.token;
        }
        throw new Error("服务器返回的JWT令牌无效");
      }
      throw new Error("HTTP Error: " + v0.responseCode + "");
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveViewController", "获取JWT令牌失败: " + catchAcc.message + "");
      throw new Error("获取授权令牌失败: " + catchAcc.message);
    }
  }
  static async fetchFlightDataFromOnlinePilots() {
    let v0, acc;
    let local_2_0;
    try {
      v0 = await LiveDataService.fetchOnlinePilots();
      local_2_0 = LiveViewController.selectedPilot === null || LiveViewController.selectedPilot === undefined ? undefined : LiveViewController.selectedPilot.callsign;
      acc = v0.find(function (p0) {
        return p0.callsign === local_2_0;
      });
      if (acc) {
        return LiveViewController.convertPilotToFlightData(acc);
      }
      throw new Error("未找到呼号为 " + local_2_0 + " 的飞行员数据");
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveViewController", "获取航班数据失败: " + catchAcc.message + "");
      throw new Error("获取航班数据失败: " + catchAcc.message);
    }
  }
}
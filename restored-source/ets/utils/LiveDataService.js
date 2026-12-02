/*
* class name:L&entry/src/main/ets/utils/LiveDataService&;
* Source code created from a .abc file.
*/
import { LiveViewController } from "@normalized:N&&&entry/src/main/ets/utils/LiveViewUtil&";
import hilog from "@ohos:hilog";
import http from "@ohos:net.http";
import liveViewManager from "@hms:core.liveview.liveViewManager";
let local_0_0 = 0;
export class LiveDataService {
  static LIVE_VIEW_API = "https://system.ldpfly.cn/hmos/LiveView.php";
  static REMOTE_LIVE_VIEW_API = "https://system.ldpfly.cn/hmos/RemoteLiveView.php";
  static PUSH_TOKEN_API = "https://system.ldpfly.cn/hmos/getPushToken.php";
  static ONLINE_PILOTS_API = "https://system.ldpfly.cn/hmos/OnlinePilots.php";
  static liveViewCreated = false;
  constructor() {}
  static async fetchLiveViewData() {
    let v0, v3 /*hilog*/;
    try {
      v0 = await http.createHttp().request(LiveDataService.LIVE_VIEW_API, {
        "method": http.RequestMethod.GET,
        "header": {
          "Content-Type": "application/json"
        }
      });
      hilog.info(local_0_0, "LiveDataService", "Flight data fetched successfully");
      v3 = JSON.parse(v0.result);
      if (v3 && typeof v3 === "object") {
        return v3;
      }
      throw new Error("Invalid flight data format");
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveDataService", "Failed to fetch flight data: " + catchAcc.message + "");
      throw new Error("数据获取失败: " + catchAcc.message + "");
    }
  }
  static async fetchOnlinePilots() {
    let v0, v3 /*hilog*/;
    try {
      v0 = await http.createHttp().request(LiveDataService.ONLINE_PILOTS_API, {
        "method": http.RequestMethod.GET,
        "header": {
          "Content-Type": "application/json"
        }
      });
      hilog.info(local_0_0, "LiveDataService", "Online pilots data fetched successfully");
      v3 = JSON.parse(v0.result);
      if (v3.status === "success") {
        return v3.data || [];
      }
      v3 = v3.message || "获取在线飞行员列表失败";
      throw new Error(v3);
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveDataService", "Failed to fetch online pilots data: " + catchAcc.message + "");
      throw new Error("在线飞行员数据获取失败: " + catchAcc.message + "");
    }
  }
  static async createRemoteLiveView(p0, p1) {
    let v0, v3 /*hilog*/, v4 /*http*/, v8 /*LiveDataService*/;
    try {
      await LiveDataService.createOrUpdateLocalLiveView(p1);
      v4 = http.createHttp();
      v8 = {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json"
        },
        "extraData": JSON.stringify({
          "device_id": p0,
          "flight_data": p1
        })
      };
      v0 = await v4.request("" + LiveDataService.REMOTE_LIVE_VIEW_API + "?endpoint=create", v8);
      hilog.info(local_0_0, "LiveDataService", "Create remote live view response: " + v0.result + "");
      if (v0.responseCode === 200) {
        if (v0.result.trim().startsWith("<html") || v0.result.trim().startsWith("<!DOCTYPE")) {
          throw new Error("Server returned HTML error page instead of JSON");
        }
        v3 = JSON.parse(v0.result);
        if (v3 && typeof v3 === "object") {
          return v3;
        }
        throw new Error("Invalid response format");
      }
      throw new Error("HTTP Error: " + v0.responseCode + "");
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveDataService", "Failed to create remote live view: " + catchAcc.message + "");
      throw new Error("创建远程实况窗失败: " + catchAcc.message + "");
    }
  }
  static async updateRemoteLiveView(p0, p1) {
    let v0, v3 /*hilog*/, v4 /*http*/, v8 /*LiveDataService*/;
    try {
      await LiveDataService.createOrUpdateLocalLiveView(p1);
      v4 = http.createHttp();
      v8 = {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json"
        },
        "extraData": JSON.stringify({
          "device_id": p0,
          "flight_data": p1
        })
      };
      v0 = await v4.request("" + LiveDataService.REMOTE_LIVE_VIEW_API + "?endpoint=update", v8);
      hilog.info(local_0_0, "LiveDataService", "Update remote live view response: " + v0.result + "");
      if (v0.responseCode === 200) {
        if (v0.result.trim().startsWith("<html") || v0.result.trim().startsWith("<!DOCTYPE")) {
          throw new Error("Server returned HTML error page instead of JSON");
        }
        v3 = JSON.parse(v0.result);
        if (v3 && typeof v3 === "object") {
          return v3;
        }
        throw new Error("Invalid response format");
      }
      throw new Error("HTTP Error: " + v0.responseCode + "");
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveDataService", "Failed to update remote live view: " + catchAcc.message + "");
      throw new Error("更新远程实况窗失败: " + catchAcc.message + "");
    }
  }
  static async endRemoteLiveView(p0) {
    let v0, v3 /*hilog*/;
    try {
      LiveDataService.liveViewCreated = false;
      v0 = await http.createHttp().request("" + LiveDataService.REMOTE_LIVE_VIEW_API + "?endpoint=end", {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json"
        },
        "extraData": JSON.stringify({
          "device_id": p0
        })
      });
      hilog.info(local_0_0, "LiveDataService", "End remote live view response: " + v0.result + "");
      if (v0.responseCode === 200) {
        if (v0.result.trim().startsWith("<html") || v0.result.trim().startsWith("<!DOCTYPE")) {
          throw new Error("Server returned HTML error page instead of JSON");
        }
        v3 = JSON.parse(v0.result);
        if (v3 && typeof v3 === "object") {
          return v3;
        }
        throw new Error("Invalid response format");
      }
      throw new Error("HTTP Error: " + v0.responseCode + "");
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveDataService", "Failed to end remote live view: " + catchAcc.message + "");
      throw new Error("结束远程实况窗失败: " + catchAcc.message + "");
    }
  }
  static async fetchPushToken(p0) {
    let v0, v3 /*hilog*/;
    try {
      hilog.info(local_0_0, "LiveDataService", "Fetching push token for device: " + p0 + "");
      v0 = await http.createHttp().request(LiveDataService.PUSH_TOKEN_API, {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json"
        },
        "extraData": JSON.stringify({
          "userId": p0
        })
      });
      hilog.info(local_0_0, "LiveDataService", "Push token request response code: " + v0.responseCode + "");
      if (v0.responseCode === 200) {
        hilog.info(local_0_0, "LiveDataService", "Push token response: " + v0.result + "");
        if (v0.result.trim().startsWith("<html") || v0.result.trim().startsWith("<!DOCTYPE")) {
          throw new Error("Server returned HTML error page instead of JSON");
        }
        v3 = JSON.parse(v0.result);
        if (v3.token) {
          hilog.info(local_0_0, "LiveDataService", "Push token fetched successfully");
          return v3.token;
        }
        v3 = v3.error || "获取推送令牌失败";
        throw new Error(v3);
      }
      throw new Error("HTTP Error: " + v0.responseCode + "");
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveDataService", "Failed to fetch push token: " + catchAcc.message + "");
      throw new Error("推送令牌获取失败: " + catchAcc.message + "");
    }
  }
  static async createOrUpdateLocalLiveView(p0) {
    let v3 /*hilog*/, v4, v5 /*DOMAIN*/;
    try {
      if (!p0.speed) {
        hilog.warn(local_0_0, "LiveDataService", "Flight speed data is missing, using default value 0");
        p0.speed = 0;
      }
      if (!p0.altitude) {
        hilog.warn(local_0_0, "LiveDataService", "Flight altitude data is missing, using default value 0");
        p0.altitude = 0;
      }
      v3 = LiveViewController.getWantAgent();
      if (!v3) {
        throw new Error("WantAgent未初始化");
      }
      v4 = {
        "id": 0,
        "event": "FLIGHT",
        "liveViewData": null
      };
      v5 = {
        "primary": null,
        "capsule": null
      };
      v5.primary = {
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
        "clickAction": v3,
        "layoutData": {
          "layoutType": liveViewManager.LayoutType.LAYOUT_TYPE_FLIGHT,
          "spaceIcon": "flight_icon1.png",
          "firstTitle": p0.origin,
          "firstContent": p0.originName || "出发机场",
          "lastTitle": p0.destination,
          "lastContent": p0.destinationName || "到达机场",
          "additionalText": "数据来源于FSD服务器，仅供参考 | LDP FLY空天模拟飞行平台"
        }
      };
      v5.capsule = {
        "type": 1,
        "status": 1,
        "icon": "icon.png",
        "backgroundColor": "#FF0A59F7",
        "title": "飞行中",
        "content": p0.flightNumber
      };
      v4.liveViewData = v5;
      if (!LiveDataService.liveViewCreated) {
        await liveViewManager.startLiveView(v4);
        LiveDataService.liveViewCreated = true;
        hilog.info(local_0_0, "LiveDataService", "Local live view created successfully");
      } else {
        await liveViewManager.updateLiveView(v4);
        hilog.info(local_0_0, "LiveDataService", "Local live view updated successfully");
      }
      return undefined;
    } catch (catchAcc) {
      hilog.error(local_0_0, "LiveDataService", "Failed to create or update local live view: " + catchAcc.message + "");
      throw new Error("实况窗操作失败: " + catchAcc.message + "");
    }
  }
}
/*
* class name:L&entry/src/main/ets/utils/FloatBallUtil&;
* Source code created from a .abc file.
*/
import { LiveDataService } from "@normalized:N&&&entry/src/main/ets/utils/LiveDataService&";
import deviceInfo from "@ohos:deviceInfo";
import floatingBall from "@ohos:window.floatingBall";
import hilog from "@ohos:hilog";
import image from "@ohos:multimedia.image";
let local_0_0 = 63505;
let local_0_1 = "[FloatBall]";
export class FloatBallController {
  static floatingBallController = undefined;
  static selectedPilot = null;
  static deviceId = "";
  static cachedIcon = undefined;
  static TARGET_PAGE = "pages/map";
  constructor() {}
  static setSelectedPilot(p0) {
    FloatBallController.selectedPilot = p0;
    FloatBallController.deviceId = deviceInfo.productModel || "unknown_device";
    hilog.info(local_0_0, local_0_1, "Selected pilot: " + p0.callsign + ", Device ID: " + FloatBallController.deviceId + "");
  }
  static getSelectedPilot() {
    return FloatBallController.selectedPilot;
  }
  static async loadIcon(p0) {
    if (FloatBallController.cachedIcon) {
      return FloatBallController.cachedIcon;
    }
    try {
      FloatBallController.cachedIcon = image.createImageSource(p0.resourceManager.getRawFileContentSync("icon1.png").buffer).createPixelMapSync();
      hilog.info(local_0_0, local_0_1, "Icon loaded successfully");
      return FloatBallController.cachedIcon;
    } catch (catchAcc) {
      hilog.error(local_0_0, local_0_1, "Failed to load icon: " + catchAcc.message + "");
      throw new Error("Failed to load icon: " + catchAcc.message + "");
    }
  }
  static async createFloatBallController(p0) {
    if (!FloatBallController.floatingBallController) {
      FloatBallController.floatingBallController = await floatingBall.create({
        "context": p0
      });
      hilog.info(local_0_0, local_0_1, "Floating ball controller created");
    }
    return undefined;
  }
  static async startFloatBall(p0, p1) {
    let v0, acc;
    let local_2_1;
    let local_2_0 = p0;
    let local_2_2 = p1;
    if (!FloatBallController.selectedPilot) {
      throw new Error("请先选择一个航班");
    }
    try {
      await FloatBallController.createFloatBallController(local_2_0);
      v0 = await FloatBallController.loadIcon(local_2_0);
      local_2_1 = FloatBallController.floatingBallController;
      if (local_2_1 != null) {
        local_2_1.on("click", function () {
          let v0 /*hilog*/;
          hilog.info(local_0_0, local_0_1, "Floating ball clicked, navigating to target page");
          v0 = {
            "bundleName": local_2_0.abilityInfo.bundleName,
            "abilityName": "EntryAbility",
            "parameters": null
          };
          v0.parameters = {
            "targetPage": FloatBallController.TARGET_PAGE,
            "flightNumber": (FloatBallController.selectedPilot === null || FloatBallController.selectedPilot === undefined ? undefined : FloatBallController.selectedPilot.callsign)
              || "",
            "departureAirport": (FloatBallController.selectedPilot === null || FloatBallController.selectedPilot === undefined ? undefined : FloatBallController.selectedPilot.departureAirport)
              || "",
            "destinationAirport": (FloatBallController.selectedPilot === null || FloatBallController.selectedPilot === undefined ? undefined : FloatBallController.selectedPilot.destinationAirport)
              || ""
          };
          if (local_2_1 != null) {
            v0 = local_2_1.restoreMainWindow(v0).then(function () {
              hilog.info(local_0_0, local_0_1, "Successfully restored main window and navigated to " + FloatBallController.TARGET_PAGE + "");
            });
            v0.catch(function (p0) {
              hilog.error(local_0_0, local_0_1, "Failed to restore main window: " + p0.code + ", " + p0.message + "");
            });
          }
        });
      }
      if (local_2_1 != null) {
        local_2_1.on("stateChange", function (p0) {
          hilog.info(local_0_0, local_0_1, "Floating ball state changed: " + p0 + "");
          if (p0 === floatingBall.FloatingBallState.STOPPED) {
            if (local_2_1 != null) {
              local_2_1.off("click");
            }
            if (local_2_1 != null) {
              local_2_1.off("stateChange");
            }
            FloatBallController.floatingBallController = undefined;
            if (local_2_2) {
              local_2_2(p0);
            }
          }
        });
      }
      acc = local_2_1 == null ? undefined : local_2_1.startFloatingBall({
        "template": floatingBall.FloatingBallTemplate.EMPHATIC,
        "title": "飞行中",
        "content": FloatBallController.selectedPilot.callsign,
        "backgroundColor": "#0A59F7",
        "icon": v0
      });
      await acc;
      hilog.info(local_0_0, local_0_1, "Floating ball started: " + FloatBallController.selectedPilot.callsign + "");
      return undefined;
    } catch (catchAcc) {
      hilog.error(local_0_0, local_0_1, "Failed to start floating ball: " + catchAcc.message + "");
      throw new Error("Failed to start floating ball: " + catchAcc.message + "");
    }
  }
  static async updateFloatBall(p0) {
    let acc;
    if (!FloatBallController.floatingBallController) {
      throw new Error("闪控球未启动");
    }
    if (!FloatBallController.selectedPilot) {
      throw new Error("没有选中的航班");
    }
    try {
      acc = (await LiveDataService.fetchOnlinePilots()).find(function (p0) {
        return p0.callsign === (FloatBallController.selectedPilot === null || FloatBallController.selectedPilot === undefined ? undefined : FloatBallController.selectedPilot.callsign);
      });
      if (acc) {
        FloatBallController.selectedPilot = acc;
      }
      acc = FloatBallController.floatingBallController === null || FloatBallController.floatingBallController === undefined ? undefined : FloatBallController.floatingBallController.updateFloatingBall({
        "template": floatingBall.FloatingBallTemplate.EMPHATIC,
        "title": "飞行中",
        "content": FloatBallController.selectedPilot.callsign,
        "backgroundColor": "#0A59F7"
      });
      await acc;
      hilog.info(local_0_0, local_0_1, "Floating ball updated: " + FloatBallController.selectedPilot.callsign + "");
      return undefined;
    } catch (catchAcc) {
      hilog.error(local_0_0, local_0_1, "Failed to update floating ball: " + catchAcc.message + "");
      throw new Error("Failed to update floating ball: " + catchAcc.message + "");
    }
  }
  static async stopFloatBall() {
    let acc;
    if (!FloatBallController.floatingBallController) {
      hilog.warn(local_0_0, local_0_1, "Floating ball is not running");
      return undefined;
    }
    try {
      acc = FloatBallController.floatingBallController === null || FloatBallController.floatingBallController === undefined ? undefined : FloatBallController.floatingBallController.stopFloatingBall();
      await acc;
      hilog.info(local_0_0, local_0_1, "Floating ball stopped");
      return undefined;
    } catch (catchAcc) {
      hilog.error(local_0_0, local_0_1, "Failed to stop floating ball: " + catchAcc.message + "");
      throw new Error("Failed to stop floating ball: " + catchAcc.message + "");
    }
  }
  static isFloatBallRunning() {
    return FloatBallController.floatingBallController !== undefined;
  }
  static cleanup() {
    if (FloatBallController.cachedIcon) {
      FloatBallController.cachedIcon.release();
      FloatBallController.cachedIcon = undefined;
    }
    FloatBallController.floatingBallController = undefined;
    FloatBallController.selectedPilot = null;
  }
}
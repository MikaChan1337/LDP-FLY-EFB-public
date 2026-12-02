/*
* class name:L&entry/src/main/ets/utils/LiveViewUtil1&;
* Source code created from a .abc file.
*/
import liveViewManager from "@hms:core.liveview.liveViewManager";
import wantAgent from "@ohos:app.ability.wantAgent";
export class LiveViewController {
  constructor() {}
  async startLiveView() {
    if (!(await LiveViewController.isLiveViewEnabled())) {
      throw new Error("Live view is disabled.");
    }
    return await liveViewManager.startLiveView(await LiveViewController.buildDefaultView());
  }
  static async buildDefaultView() {
    let v2 = {
      "id": 0,
      "event": "FLIGHT",
      "liveViewData": null
    };
    let v3 = {
      "primary": null,
      "capsule": null
    };
    let v4 = {
      "title": "CSN1275",
      "content": [{
        "text": "高度 "
      }, {
        "text": "11000",
        "textColor": "#FF0A59F7"
      }, {
        "text": " ft"
      }, {
        "text": " | "
      }, {
        "text": " 速度 "
      }, {
        "text": "230",
        "textColor": "#FF0A59F7"
      }, {
        "text": " Kts"
      }],
      "keepTime": 15,
      "clickAction": await LiveViewController.buildWantAgent(),
      "backgroundType": liveViewManager.BackgroundType.SYS_BACKGROUND_FLIGHT_SUNSET,
      "layoutData": {
        "layoutType": liveViewManager.LayoutType.LAYOUT_TYPE_FLIGHT,
        "weatherInfo": {
          "weatherType": liveViewManager.WeatherType.WEATHER_TYPE_SUNNY,
          "locationType": liveViewManager.WeatherLocationType.LOCATION_TYPE_DESTINATION,
          "highTemperature": 30,
          "lowTemperature": -10
        },
        "firstTitle": "ZGGG",
        "firstContent": "广州白云",
        "lastTitle": "ZBAD",
        "lastContent": "北京大兴",
        "spaceIcon": "icon_plane.png",
        "isHorizontalLineDisplayed": false,
        "additionalText": "数据来源于FSD服务器，仅供参考 | LDP FLY空天模拟飞行平台"
      }
    };
    v3.primary = v4;
    v3.capsule = {
      "type": liveViewManager.CapsuleType.CAPSULE_TYPE_TEXT,
      "status": 1,
      "icon": "capsule_store.png",
      "backgroundColor": "#ff0959F8",
      "title": "1275",
      "content": "速度：240 kts | 高度：11000 ft"
    };
    v2.liveViewData = v3;
    return v2;
  }
  static async isLiveViewEnabled() {
    return await liveViewManager.isLiveViewEnabled();
  }
  static async buildWantAgent() {
    return await wantAgent.getWantAgent({
      "wants": [{
        "bundleName": "com.example.ldpflyefb",
        "abilityName": "EntryAbility",
        "moduleName": "entry",
        "parameters": {
          "flightNo": "CSN1275",
          "departure": "ZGGG",
          "destination": "ZBAD"
        }
      }],
      "actionType": wantAgent.OperationType.START_ABILITY,
      "requestCode": 0,
      "actionFlags": [wantAgent.WantAgentFlags.UPDATE_PRESENT_FLAG]
    });
  }
}
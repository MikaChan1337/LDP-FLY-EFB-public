/*
* class name:L&entry/src/main/ets/backgroundability/BackGroundAbility&;
* Source code created from a .abc file.
*/
import UIAbility from "@ohos:app.ability.UIAbility";
import commonEventManager from "@ohos:commonEventManager";
import hilog from "@ohos:hilog";
export default class BackGroundAbility extends UIAbility {
  constructor(p0) {
    return super(...arguments);
  }
  onPrepareToTerminate() {
    hilog.info(0, "testTag", "BackGroundAbility onPrepareToTerminate called");
    commonEventManager.publish("BackgroundAbility_onPrepareToTerminate_event", {
      "code": 1,
      "data": "initial data"
    }, function (p0) {
      if (p0) {
        hilog.error(0, "testTag", "Failed to publish common event. Code is " + p0.code + ", message is " + p0.message + "");
      } else {
        hilog.info(0, "testTag", "Succeeded in publishing common event.");
      }
    });
    return false;
  }
  onCreate() {
    hilog.info(0, "testTag", "BackGroundAbility onCreate");
  }
  onDestroy() {
    hilog.info(0, "testTag", "BackGroundAbility onDestroy");
  }
  onForeground() {
    hilog.info(0, "testTag", "BackGroundAbility onForeground");
  }
  onBackground() {
    hilog.info(0, "testTag", "BackGroundAbility onBackground");
  }
}
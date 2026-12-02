/*
* class name:L&entry/src/main/ets/utils/StatusBarUtil&;
* Source code created from a .abc file.
*/
import contextConstant from "@ohos:app.ability.contextConstant";
import hilog from "@ohos:hilog";
import image from "@ohos:multimedia.image";
import statusBarManager from "@hms:pcService.statusBarManager";
let local_0_0 = async function (p0, p1) {
  return Promise.resolve(await image.createImageSource(p1.resourceManager.getRawFileContentSync(p0).buffer).createPixelMap());
};
export async function loadStatusBar(p0) {
  let v7;
  let v4 = {
    "white": await local_0_0("white.png", p0),
    "black": await local_0_0("black.png", p0)
  };
  let v6 = [];
  v6.push({
    "subTitle": "子菜单项",
    "menuAction": {
      "abilityName": "EntryAbility",
      "moduleName": "entry",
      "menuCode": "sub1",
      "notifyOnly": true
    }
  });
  v7 = [];
  v7.push({
    "title": "一级菜单项",
    "subMenu": v6
  });
  [].push(v7);
  try {
    statusBarManager.addToStatusBar(p0, {
      "icons": v4,
      "quickOperation": {
        "abilityName": "",
        "title": "backgroundWindowShow",
        "height": 30,
        "moduleName": "entry"
      }
    });
    hilog.info(0, "testTag", "addToStatusBar success");
    Promise.resolve();
  } catch (catchAcc) {
    hilog.error(0, "testTag", "addToStatusBar failed. error code: " + catchAcc.code + ", error message: " + catchAcc.message + "");
  }
  return undefined;
}
export function holdStatusBar(p0) {
  let local_1_0 = p0;
  return new Promise(function (p0, p1) {
    let local_2_1 = p0;
    let local_2_0 = p1;
    local_1_0.startAbility({
      "bundleName": "com.example.ldpflyefb",
      "abilityName": "BackGroundAbility"
    }, {
      "processMode": contextConstant.ProcessMode.NEW_PROCESS_ATTACH_TO_STATUS_BAR_ITEM,
      "startupVisibility": contextConstant.StartupVisibility.STARTUP_HIDE
    }, function (p0) {
      if (p0.code) {
        hilog.error(0, "testTag", "startError:: " + JSON.stringify(p0) + "}");
        local_2_0();
      } else {
        hilog.info(0, "testTag", "backgroundAbility Success");
        local_2_1();
      }
    });
  });
}
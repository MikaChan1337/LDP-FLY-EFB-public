/*
* class name:L&entry/src/main/ets/pages/FlightDataCalculation&;
* Source code created from a .abc file.
*/
import { SegmentButton } from "@ohos:arkui.advanced.SegmentButton";
import { SegmentButtonOptions } from "@ohos:arkui.advanced.SegmentButton";
import curves from "@native:ohos.curves";
import { hdsEffect } from "@hms:hds.hdsBaseComponent";
import liveViewManager from "@hms:core.liveview.liveViewManager";
import wantAgent from "@ohos:app.ability.wantAgent";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
PersistentStorage.persistProp("timerHours", 0);
PersistentStorage.persistProp("timerMinutes", 0);
PersistentStorage.persistProp("timerSeconds", 0);
PersistentStorage.persistProp("timerRunning", false);
class FlightDataCalculator extends ViewPU {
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
    v1.__controller = new ObservedPropertyObjectPU(new hdsEffect.ShaderEffectController(), v1, "controller");
    v1.__hours = new ObservedPropertySimplePU(0, v1, "hours");
    v1.__minutes = new ObservedPropertySimplePU(0, v1, "minutes");
    v1.__seconds = new ObservedPropertySimplePU(0, v1, "seconds");
    v1.__isTimerRunning = new ObservedPropertySimplePU(false, v1, "isTimerRunning");
    v1.__timerId = new ObservedPropertySimplePU(-1, v1, "timerId");
    v1.__liveViewStarted = new ObservedPropertySimplePU(false, v1, "liveViewStarted");
    v1.__lengthValue = new ObservedPropertySimplePU("", v1, "lengthValue");
    v1.__lengthFromUnit = new ObservedPropertySimplePU("米", v1, "lengthFromUnit");
    v1.__lengthToUnit = new ObservedPropertySimplePU("英尺", v1, "lengthToUnit");
    v1.__lengthResult = new ObservedPropertySimplePU("", v1, "lengthResult");
    v1.__speedValue = new ObservedPropertySimplePU("", v1, "speedValue");
    v1.__speedFromUnit = new ObservedPropertySimplePU("节", v1, "speedFromUnit");
    v1.__speedToUnit = new ObservedPropertySimplePU("公里/小时", v1, "speedToUnit");
    v1.__speedResult = new ObservedPropertySimplePU("", v1, "speedResult");
    v1.__weightValue = new ObservedPropertySimplePU("", v1, "weightValue");
    v1.__weightFromUnit = new ObservedPropertySimplePU("公斤", v1, "weightFromUnit");
    v1.__weightToUnit = new ObservedPropertySimplePU("磅", v1, "weightToUnit");
    v1.__weightResult = new ObservedPropertySimplePU("", v1, "weightResult");
    v1.__tempValue = new ObservedPropertySimplePU("", v1, "tempValue");
    v1.__tempFromUnit = new ObservedPropertySimplePU("摄氏度", v1, "tempFromUnit");
    v1.__tempToUnit = new ObservedPropertySimplePU("华氏度", v1, "tempToUnit");
    v1.__tempResult = new ObservedPropertySimplePU("", v1, "tempResult");
    v1.__result = new ObservedPropertySimplePU("", v1, "result");
    v1.__resultValue = new ObservedPropertySimplePU("", v1, "resultValue");
    v1.__currentCardIndex = new ObservedPropertySimplePU(0, v1, "currentCardIndex");
    v1.__cardTranslateX = new ObservedPropertySimplePU(0, v1, "cardTranslateX");
    v1.__cardOpacity = new ObservedPropertySimplePU(1, v1, "cardOpacity");
    v1.__isAnimating = new ObservedPropertySimplePU(false, v1, "isAnimating");
    v1.__titleAnimated = new ObservedPropertySimplePU(false, v1, "titleAnimated");
    v1.__instructionsAnimated = new ObservedPropertySimplePU(false, v1, "instructionsAnimated");
    v1.__numberTransition = new ObservedPropertyObjectPU(new NumericTextTransition({
      "flipDirection": FlipDirection.DOWN,
      "enableBlur": true
    }), v1, "numberTransition");
    v1.__tabOptions = new ObservedPropertyObjectPU(SegmentButtonOptions.tab({
      "buttons": [{
        "text": "计时器"
      }, {
        "text": "长度"
      }, {
        "text": "速度"
      }, {
        "text": "重量"
      }, {
        "text": "温度"
      }],
      "backgroundColor": Color.Transparent,
      "backgroundBlurStyle": BlurStyle.BACKGROUND_THICK
    }), v1, "tabOptions");
    v1.__tabSelectedIndexes = new ObservedPropertyObjectPU([0], v1, "tabSelectedIndexes");
    v1.__timerStartButtonPressed = new ObservedPropertySimplePU(false, v1, "timerStartButtonPressed");
    v1.__timerResetButtonPressed = new ObservedPropertySimplePU(false, v1, "timerResetButtonPressed");
    v1.__lengthButtonPressed = new ObservedPropertySimplePU(false, v1, "lengthButtonPressed");
    v1.__speedButtonPressed = new ObservedPropertySimplePU(false, v1, "speedButtonPressed");
    v1.__weightButtonPressed = new ObservedPropertySimplePU(false, v1, "weightButtonPressed");
    v1.__tempButtonPressed = new ObservedPropertySimplePU(false, v1, "tempButtonPressed");
    v1.setInitiallyProvidedValue(p1);
    v1.declareWatch("tabSelectedIndexes", v1.onTabSelectedIndexesChange);
    v1.finalizeConstruction();
    return v1;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.controller !== undefined) {
      this.controller = p0.controller;
    }
    if (p0.hours !== undefined) {
      this.hours = p0.hours;
    }
    if (p0.minutes !== undefined) {
      this.minutes = p0.minutes;
    }
    if (p0.seconds !== undefined) {
      this.seconds = p0.seconds;
    }
    if (p0.isTimerRunning !== undefined) {
      this.isTimerRunning = p0.isTimerRunning;
    }
    if (p0.timerId !== undefined) {
      this.timerId = p0.timerId;
    }
    if (p0.liveViewStarted !== undefined) {
      this.liveViewStarted = p0.liveViewStarted;
    }
    if (p0.lengthValue !== undefined) {
      this.lengthValue = p0.lengthValue;
    }
    if (p0.lengthFromUnit !== undefined) {
      this.lengthFromUnit = p0.lengthFromUnit;
    }
    if (p0.lengthToUnit !== undefined) {
      this.lengthToUnit = p0.lengthToUnit;
    }
    if (p0.lengthResult !== undefined) {
      this.lengthResult = p0.lengthResult;
    }
    if (p0.speedValue !== undefined) {
      this.speedValue = p0.speedValue;
    }
    if (p0.speedFromUnit !== undefined) {
      this.speedFromUnit = p0.speedFromUnit;
    }
    if (p0.speedToUnit !== undefined) {
      this.speedToUnit = p0.speedToUnit;
    }
    if (p0.speedResult !== undefined) {
      this.speedResult = p0.speedResult;
    }
    if (p0.weightValue !== undefined) {
      this.weightValue = p0.weightValue;
    }
    if (p0.weightFromUnit !== undefined) {
      this.weightFromUnit = p0.weightFromUnit;
    }
    if (p0.weightToUnit !== undefined) {
      this.weightToUnit = p0.weightToUnit;
    }
    if (p0.weightResult !== undefined) {
      this.weightResult = p0.weightResult;
    }
    if (p0.tempValue !== undefined) {
      this.tempValue = p0.tempValue;
    }
    if (p0.tempFromUnit !== undefined) {
      this.tempFromUnit = p0.tempFromUnit;
    }
    if (p0.tempToUnit !== undefined) {
      this.tempToUnit = p0.tempToUnit;
    }
    if (p0.tempResult !== undefined) {
      this.tempResult = p0.tempResult;
    }
    if (p0.result !== undefined) {
      this.result = p0.result;
    }
    if (p0.resultValue !== undefined) {
      this.resultValue = p0.resultValue;
    }
    if (p0.currentCardIndex !== undefined) {
      this.currentCardIndex = p0.currentCardIndex;
    }
    if (p0.cardTranslateX !== undefined) {
      this.cardTranslateX = p0.cardTranslateX;
    }
    if (p0.cardOpacity !== undefined) {
      this.cardOpacity = p0.cardOpacity;
    }
    if (p0.isAnimating !== undefined) {
      this.isAnimating = p0.isAnimating;
    }
    if (p0.titleAnimated !== undefined) {
      this.titleAnimated = p0.titleAnimated;
    }
    if (p0.instructionsAnimated !== undefined) {
      this.instructionsAnimated = p0.instructionsAnimated;
    }
    if (p0.numberTransition !== undefined) {
      this.numberTransition = p0.numberTransition;
    }
    if (p0.tabOptions !== undefined) {
      this.tabOptions = p0.tabOptions;
    }
    if (p0.tabSelectedIndexes !== undefined) {
      this.tabSelectedIndexes = p0.tabSelectedIndexes;
    }
    if (p0.timerStartButtonPressed !== undefined) {
      this.timerStartButtonPressed = p0.timerStartButtonPressed;
    }
    if (p0.timerResetButtonPressed !== undefined) {
      this.timerResetButtonPressed = p0.timerResetButtonPressed;
    }
    if (p0.lengthButtonPressed !== undefined) {
      this.lengthButtonPressed = p0.lengthButtonPressed;
    }
    if (p0.speedButtonPressed !== undefined) {
      this.speedButtonPressed = p0.speedButtonPressed;
    }
    if (p0.weightButtonPressed !== undefined) {
      this.weightButtonPressed = p0.weightButtonPressed;
    }
    if (p0.tempButtonPressed !== undefined) {
      this.tempButtonPressed = p0.tempButtonPressed;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__controller.purgeDependencyOnElmtId(p0);
    this.__hours.purgeDependencyOnElmtId(p0);
    this.__minutes.purgeDependencyOnElmtId(p0);
    this.__seconds.purgeDependencyOnElmtId(p0);
    this.__isTimerRunning.purgeDependencyOnElmtId(p0);
    this.__timerId.purgeDependencyOnElmtId(p0);
    this.__liveViewStarted.purgeDependencyOnElmtId(p0);
    this.__lengthValue.purgeDependencyOnElmtId(p0);
    this.__lengthFromUnit.purgeDependencyOnElmtId(p0);
    this.__lengthToUnit.purgeDependencyOnElmtId(p0);
    this.__lengthResult.purgeDependencyOnElmtId(p0);
    this.__speedValue.purgeDependencyOnElmtId(p0);
    this.__speedFromUnit.purgeDependencyOnElmtId(p0);
    this.__speedToUnit.purgeDependencyOnElmtId(p0);
    this.__speedResult.purgeDependencyOnElmtId(p0);
    this.__weightValue.purgeDependencyOnElmtId(p0);
    this.__weightFromUnit.purgeDependencyOnElmtId(p0);
    this.__weightToUnit.purgeDependencyOnElmtId(p0);
    this.__weightResult.purgeDependencyOnElmtId(p0);
    this.__tempValue.purgeDependencyOnElmtId(p0);
    this.__tempFromUnit.purgeDependencyOnElmtId(p0);
    this.__tempToUnit.purgeDependencyOnElmtId(p0);
    this.__tempResult.purgeDependencyOnElmtId(p0);
    this.__result.purgeDependencyOnElmtId(p0);
    this.__resultValue.purgeDependencyOnElmtId(p0);
    this.__currentCardIndex.purgeDependencyOnElmtId(p0);
    this.__cardTranslateX.purgeDependencyOnElmtId(p0);
    this.__cardOpacity.purgeDependencyOnElmtId(p0);
    this.__isAnimating.purgeDependencyOnElmtId(p0);
    this.__titleAnimated.purgeDependencyOnElmtId(p0);
    this.__instructionsAnimated.purgeDependencyOnElmtId(p0);
    this.__numberTransition.purgeDependencyOnElmtId(p0);
    this.__tabOptions.purgeDependencyOnElmtId(p0);
    this.__tabSelectedIndexes.purgeDependencyOnElmtId(p0);
    this.__timerStartButtonPressed.purgeDependencyOnElmtId(p0);
    this.__timerResetButtonPressed.purgeDependencyOnElmtId(p0);
    this.__lengthButtonPressed.purgeDependencyOnElmtId(p0);
    this.__speedButtonPressed.purgeDependencyOnElmtId(p0);
    this.__weightButtonPressed.purgeDependencyOnElmtId(p0);
    this.__tempButtonPressed.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__controller.aboutToBeDeleted();
    this.__hours.aboutToBeDeleted();
    this.__minutes.aboutToBeDeleted();
    this.__seconds.aboutToBeDeleted();
    this.__isTimerRunning.aboutToBeDeleted();
    this.__timerId.aboutToBeDeleted();
    this.__liveViewStarted.aboutToBeDeleted();
    this.__lengthValue.aboutToBeDeleted();
    this.__lengthFromUnit.aboutToBeDeleted();
    this.__lengthToUnit.aboutToBeDeleted();
    this.__lengthResult.aboutToBeDeleted();
    this.__speedValue.aboutToBeDeleted();
    this.__speedFromUnit.aboutToBeDeleted();
    this.__speedToUnit.aboutToBeDeleted();
    this.__speedResult.aboutToBeDeleted();
    this.__weightValue.aboutToBeDeleted();
    this.__weightFromUnit.aboutToBeDeleted();
    this.__weightToUnit.aboutToBeDeleted();
    this.__weightResult.aboutToBeDeleted();
    this.__tempValue.aboutToBeDeleted();
    this.__tempFromUnit.aboutToBeDeleted();
    this.__tempToUnit.aboutToBeDeleted();
    this.__tempResult.aboutToBeDeleted();
    this.__result.aboutToBeDeleted();
    this.__resultValue.aboutToBeDeleted();
    this.__currentCardIndex.aboutToBeDeleted();
    this.__cardTranslateX.aboutToBeDeleted();
    this.__cardOpacity.aboutToBeDeleted();
    this.__isAnimating.aboutToBeDeleted();
    this.__titleAnimated.aboutToBeDeleted();
    this.__instructionsAnimated.aboutToBeDeleted();
    this.__numberTransition.aboutToBeDeleted();
    this.__tabOptions.aboutToBeDeleted();
    this.__tabSelectedIndexes.aboutToBeDeleted();
    this.__timerStartButtonPressed.aboutToBeDeleted();
    this.__timerResetButtonPressed.aboutToBeDeleted();
    this.__lengthButtonPressed.aboutToBeDeleted();
    this.__speedButtonPressed.aboutToBeDeleted();
    this.__weightButtonPressed.aboutToBeDeleted();
    this.__tempButtonPressed.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get controller() {
    return this.__controller.get();
  }
  set controller(p0) {
    this.__controller.set(p0);
  }
  get hours() {
    return this.__hours.get();
  }
  set hours(p0) {
    this.__hours.set(p0);
  }
  get minutes() {
    return this.__minutes.get();
  }
  set minutes(p0) {
    this.__minutes.set(p0);
  }
  get seconds() {
    return this.__seconds.get();
  }
  set seconds(p0) {
    this.__seconds.set(p0);
  }
  get isTimerRunning() {
    return this.__isTimerRunning.get();
  }
  set isTimerRunning(p0) {
    this.__isTimerRunning.set(p0);
  }
  get timerId() {
    return this.__timerId.get();
  }
  set timerId(p0) {
    this.__timerId.set(p0);
  }
  get liveViewStarted() {
    return this.__liveViewStarted.get();
  }
  set liveViewStarted(p0) {
    this.__liveViewStarted.set(p0);
  }
  get lengthValue() {
    return this.__lengthValue.get();
  }
  set lengthValue(p0) {
    this.__lengthValue.set(p0);
  }
  get lengthFromUnit() {
    return this.__lengthFromUnit.get();
  }
  set lengthFromUnit(p0) {
    this.__lengthFromUnit.set(p0);
  }
  get lengthToUnit() {
    return this.__lengthToUnit.get();
  }
  set lengthToUnit(p0) {
    this.__lengthToUnit.set(p0);
  }
  get lengthResult() {
    return this.__lengthResult.get();
  }
  set lengthResult(p0) {
    this.__lengthResult.set(p0);
  }
  get speedValue() {
    return this.__speedValue.get();
  }
  set speedValue(p0) {
    this.__speedValue.set(p0);
  }
  get speedFromUnit() {
    return this.__speedFromUnit.get();
  }
  set speedFromUnit(p0) {
    this.__speedFromUnit.set(p0);
  }
  get speedToUnit() {
    return this.__speedToUnit.get();
  }
  set speedToUnit(p0) {
    this.__speedToUnit.set(p0);
  }
  get speedResult() {
    return this.__speedResult.get();
  }
  set speedResult(p0) {
    this.__speedResult.set(p0);
  }
  get weightValue() {
    return this.__weightValue.get();
  }
  set weightValue(p0) {
    this.__weightValue.set(p0);
  }
  get weightFromUnit() {
    return this.__weightFromUnit.get();
  }
  set weightFromUnit(p0) {
    this.__weightFromUnit.set(p0);
  }
  get weightToUnit() {
    return this.__weightToUnit.get();
  }
  set weightToUnit(p0) {
    this.__weightToUnit.set(p0);
  }
  get weightResult() {
    return this.__weightResult.get();
  }
  set weightResult(p0) {
    this.__weightResult.set(p0);
  }
  get tempValue() {
    return this.__tempValue.get();
  }
  set tempValue(p0) {
    this.__tempValue.set(p0);
  }
  get tempFromUnit() {
    return this.__tempFromUnit.get();
  }
  set tempFromUnit(p0) {
    this.__tempFromUnit.set(p0);
  }
  get tempToUnit() {
    return this.__tempToUnit.get();
  }
  set tempToUnit(p0) {
    this.__tempToUnit.set(p0);
  }
  get tempResult() {
    return this.__tempResult.get();
  }
  set tempResult(p0) {
    this.__tempResult.set(p0);
  }
  get result() {
    return this.__result.get();
  }
  set result(p0) {
    this.__result.set(p0);
  }
  get resultValue() {
    return this.__resultValue.get();
  }
  set resultValue(p0) {
    this.__resultValue.set(p0);
  }
  get currentCardIndex() {
    return this.__currentCardIndex.get();
  }
  set currentCardIndex(p0) {
    this.__currentCardIndex.set(p0);
  }
  get cardTranslateX() {
    return this.__cardTranslateX.get();
  }
  set cardTranslateX(p0) {
    this.__cardTranslateX.set(p0);
  }
  get cardOpacity() {
    return this.__cardOpacity.get();
  }
  set cardOpacity(p0) {
    this.__cardOpacity.set(p0);
  }
  get isAnimating() {
    return this.__isAnimating.get();
  }
  set isAnimating(p0) {
    this.__isAnimating.set(p0);
  }
  get titleAnimated() {
    return this.__titleAnimated.get();
  }
  set titleAnimated(p0) {
    this.__titleAnimated.set(p0);
  }
  get instructionsAnimated() {
    return this.__instructionsAnimated.get();
  }
  set instructionsAnimated(p0) {
    this.__instructionsAnimated.set(p0);
  }
  get numberTransition() {
    return this.__numberTransition.get();
  }
  set numberTransition(p0) {
    this.__numberTransition.set(p0);
  }
  get tabOptions() {
    return this.__tabOptions.get();
  }
  set tabOptions(p0) {
    this.__tabOptions.set(p0);
  }
  get tabSelectedIndexes() {
    return this.__tabSelectedIndexes.get();
  }
  set tabSelectedIndexes(p0) {
    this.__tabSelectedIndexes.set(p0);
  }
  get timerStartButtonPressed() {
    return this.__timerStartButtonPressed.get();
  }
  set timerStartButtonPressed(p0) {
    this.__timerStartButtonPressed.set(p0);
  }
  get timerResetButtonPressed() {
    return this.__timerResetButtonPressed.get();
  }
  set timerResetButtonPressed(p0) {
    this.__timerResetButtonPressed.set(p0);
  }
  get lengthButtonPressed() {
    return this.__lengthButtonPressed.get();
  }
  set lengthButtonPressed(p0) {
    this.__lengthButtonPressed.set(p0);
  }
  get speedButtonPressed() {
    return this.__speedButtonPressed.get();
  }
  set speedButtonPressed(p0) {
    this.__speedButtonPressed.set(p0);
  }
  get weightButtonPressed() {
    return this.__weightButtonPressed.get();
  }
  set weightButtonPressed(p0) {
    this.__weightButtonPressed.set(p0);
  }
  get tempButtonPressed() {
    return this.__tempButtonPressed.get();
  }
  set tempButtonPressed(p0) {
    this.__tempButtonPressed.set(p0);
  }
  static getEntryName() {
    return "FlightDataCalculator";
  }
  aboutToAppear() {
    if (this.isTimerRunning) {
      this.startTimer();
    }
  }
  startTimer() {
    let local_1_0 = this;
    if (!local_1_0.isTimerRunning) {
      local_1_0.isTimerRunning = true;
      AppStorage.Set("timerRunning", true);
      local_1_0.timerId = setInterval(function () {
        let v1;
        local_1_0.seconds = local_1_0.seconds + 1;
        AppStorage.Set("timerSeconds", local_1_0.seconds);
        if (local_1_0.seconds >= 60) {
          v1 = 0;
          local_1_0.seconds = 0;
          AppStorage.Set("timerSeconds", local_1_0.seconds);
          local_1_0.minutes = local_1_0.minutes + 1;
          AppStorage.Set("timerMinutes", local_1_0.minutes);
          if (local_1_0.minutes >= 60) {
            local_1_0.minutes = v1;
            AppStorage.Set("timerMinutes", local_1_0.minutes);
            local_1_0.hours = local_1_0.hours + 1;
            AppStorage.Set("timerHours", local_1_0.hours);
          }
        }
      }, 1000);
      local_1_0.startLiveView();
    }
  }
  stopTimer() {
    if (this.isTimerRunning) {
      this.isTimerRunning = false;
      AppStorage.Set("timerRunning", false);
      clearInterval(this.timerId);
      this.stopLiveView();
    }
  }
  resetTimer() {
    this.stopTimer();
    this.hours = 0;
    this.minutes = 0;
    this.seconds = 0;
    AppStorage.Set("timerHours", 0);
    AppStorage.Set("timerMinutes", 0);
    AppStorage.Set("timerSeconds", 0);
    if (this.liveViewStarted) {
      this.stopLiveView();
    }
  }
  async startLiveView() {
    try {
      if (await this.isLiveViewEnabled()) {
        await liveViewManager.startLiveView(await this.buildLiveView());
        this.liveViewStarted = true;
      }
    } catch (catchAcc) {
      console.error("Failed to start live view:", catchAcc);
    }
    return undefined;
  }
  async updateLiveView() {
    let v0;
    try {
      if ((await this.isLiveViewEnabled()) && this.liveViewStarted) {
        v0 = await this.buildLiveView();
        v0.liveViewData.primary.title = "计时中 " + this.hours.toString().padStart(2, "0") + ":" + this.minutes.toString().padStart(2, "0") + ":" + this.seconds.toString().padStart(2, "0") + "";
        await liveViewManager.updateLiveView(v0);
      }
    } catch (catchAcc) {
      console.error("Failed to update live view:", catchAcc);
    }
    return undefined;
  }
  async stopLiveView() {
    let v0;
    try {
      if ((await this.isLiveViewEnabled()) && this.liveViewStarted) {
        v0 = await this.buildLiveView();
        v0.liveViewData.primary.title = "计时器已停止";
        await liveViewManager.stopLiveView(v0);
        this.liveViewStarted = false;
      }
    } catch (catchAcc) {
      console.error("Failed to stop live view:", catchAcc);
    }
    return undefined;
  }
  async isLiveViewEnabled() {
    try {
      return await liveViewManager.isLiveViewEnabled();
    } catch (catchAcc) {
      console.error("Failed to check live view enabled:", catchAcc);
      return false;
    }
  }
  async buildWantAgent() {
    return await wantAgent.getWantAgent({
      "wants": [{
        "bundleName": "com.example.ldpflyefb",
        "abilityName": "EntryAbility"
      }],
      "actionType": wantAgent.OperationType.START_ABILITIES,
      "requestCode": 0,
      "actionFlags": [wantAgent.WantAgentFlags.UPDATE_PRESENT_FLAG]
    });
  }
  async buildLiveView() {
    let v2;
    let v3 = {
      "id": Date.now(),
      "event": "TIMER",
      "timer": null,
      "liveViewData": null
    };
    let v4 = {
      "time": (this.hours * 3600 + this.minutes * 60 + this.seconds) * 1000,
      "isCountdown": false,
      "isPaused": !this.isTimerRunning
    };
    v3.timer = v4;
    v2 = {
      "primary": null,
      "capsule": null
    };
    v4 = {
      "title": "计时中 " + this.hours.toString().padStart(2, "0") + ":" + this.minutes.toString().padStart(2, "0") + ":" + this.seconds.toString().padStart(2, "0") + "",
      "content": [{
        "text": "计时器运行中 "
      }, {
        "text": "${placeholder.timer}",
        "textColor": "#FF10C1F7"
      }],
      "keepTime": 15,
      "clickAction": await this.buildWantAgent(),
      "layoutData": {
        "layoutType": liveViewManager.LayoutType.LAYOUT_TYPE_PROGRESS,
        "progress": 0,
        "color": "#FF10C1F7",
        "backgroundColor": "#FF000000",
        "indicatorType": liveViewManager.IndicatorType.INDICATOR_TYPE_OVERLAY,
        "indicatorIcon": "",
        "lineType": liveViewManager.LineType.LINE_TYPE_DOTTED_LINE,
        "nodeIcons": ["", ""]
      }
    };
    v2.primary = v4;
    v4 = {
      "type": liveViewManager.CapsuleType.CAPSULE_TYPE_TIMER,
      "status": this.isTimerRunning ? 1 : 0,
      "icon": "",
      "backgroundColor": "#FF10C1F7",
      "title": "" + this.hours.toString().padStart(2, "0") + ":" + this.minutes.toString().padStart(2, "0") + ":" + this.seconds.toString().padStart(2, "0") + ""
    };
    v2.capsule = v4;
    v3.liveViewData = v2;
    return v3;
  }
  convertLength() {
    let v0, v1, v2;
    if (!this.lengthValue) {
      this.lengthResult = "";
      return;
    }
    v0 = parseFloat(this.lengthValue);
    if (isNaN(v0)) {
      this.lengthResult = "无效输入";
      return;
    }
    v2 = new Map([["米", 1], ["千米", 1000], ["厘米", 0.01], ["毫米", 0.001], ["英寸", 0.0254], ["英尺", 0.3048], ["码", 0.9144], ["英里", 1609.344]]);
    v0 *= v2.get(this.lengthFromUnit) || 1;
    v1 = v2.get(this.lengthToUnit) || 1;
    this.lengthResult = (v0 / v1).toFixed(4);
    return;
  }
  convertSpeed() {
    let v0, v1, v2;
    if (!this.speedValue) {
      this.speedResult = "";
      return;
    }
    v0 = parseFloat(this.speedValue);
    if (isNaN(v0)) {
      this.speedResult = "无效输入";
      return;
    }
    v2 = new Map([["节", 0.514444], ["公里/小时", 0.277778], ["米/秒", 1], ["英里/小时", 0.44704], ["马赫", 343]]);
    v0 *= v2.get(this.speedFromUnit) || 1;
    v1 = v2.get(this.speedToUnit) || 1;
    this.speedResult = (v0 / v1).toFixed(4);
    return;
  }
  convertWeight() {
    let v0, v1, v2;
    if (!this.weightValue) {
      this.weightResult = "";
      return;
    }
    v0 = parseFloat(this.weightValue);
    if (isNaN(v0)) {
      this.weightResult = "无效输入";
      return;
    }
    v2 = new Map([["公斤", 1], ["克", 0.001], ["吨", 1000], ["磅", 0.453592], ["盎司", 0.0283495]]);
    v0 *= v2.get(this.weightFromUnit) || 1;
    v1 = v2.get(this.weightToUnit) || 1;
    this.weightResult = (v0 / v1).toFixed(4);
    return;
  }
  convertTemperature() {
    let v0;
    if (!this.tempValue) {
      this.tempResult = "";
      return;
    }
    v0 = parseFloat(this.tempValue);
    if (isNaN(v0)) {
      this.tempResult = "无效输入";
      return;
    }
    if (this.tempFromUnit !== "摄氏度") {
      if (this.tempFromUnit !== "华氏度") {
        if (this.tempToUnit === "摄氏度") {
          v0 -= 273.15;
        } else if (this.tempToUnit === "华氏度") {
          v0 = (v0 - 273.15) * 9 / 5 + 32;
        }
      } else if (this.tempToUnit === "摄氏度") {
        v0 = (v0 - 32) * 5 / 9;
      } else if (this.tempToUnit === "开尔文") {
        v0 = (v0 - 32) * 5 / 9 + 273.15;
      }
    } else if (this.tempToUnit === "华氏度") {
      v0 = v0 * 9 / 5 + 32;
    } else if (this.tempToUnit === "开尔文") {
      v0 += 273.15;
    }
    this.tempResult = v0.toFixed(2);
    return;
  }
  onTabSelectedIndexesChange() {
    if (this.tabSelectedIndexes.length > 0) {
      this.switchCard(this.tabSelectedIndexes[0]);
    }
  }
  switchCard(p0) {
    let local_1_1 = this;
    let local_1_0 = p0;
    if (local_1_1.isAnimating || local_1_1.currentCardIndex === local_1_0) {
      return;
    }
    local_1_1.isAnimating = true;
    local_1_1.cardTranslateX = 300;
    local_1_1.cardOpacity = 0;
    setTimeout(function () {
      local_1_1.currentCardIndex = local_1_0;
      local_1_1.clearResults();
      local_1_1.cardTranslateX = -300;
      local_1_1.getUIContext().animateTo({
        "duration": 600,
        "curve": curves.springMotion(0.4, 0.7)
      }, function () {
        local_1_1.cardTranslateX = 0;
        local_1_1.cardOpacity = 1;
        local_1_1.isAnimating = false;
      });
    }, 200);
    return;
  }
  clearResults() {
    this.result = "";
    this.resultValue = "";
    this.lengthValue = "";
    this.lengthResult = "";
    this.speedValue = "";
    this.speedResult = "";
    this.weightValue = "";
    this.weightResult = "";
    this.tempValue = "";
    this.tempResult = "";
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Stack.create();
      v2 = new hdsEffect.HdsEffectBuilder().shaderEffect({
        "effectType": hdsEffect.EffectType.UV_BACKGROUND_FLOW_LIGHT,
        "animation": {
          "duration": 10000,
          "iterations": -1,
          "autoPlay": true,
          "onFinish": function () {
            console.info("Background flow light animation finished");
          }
        },
        "controller": local_1_0.controller
      }).buildEffect();
      Stack.visualEffect(v2);
      Stack.width("100%");
      Stack.height("100%");
      Stack.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
    }, Stack);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v4;
      Text.create("飞行数据计算器");
      v4 = {
        "duration": local_1_0.titleAnimated ? 0 : 500,
        "curve": curves.springMotion(0.5, 0.6)
      };
      globalThis.Context.animation(v4);
      Text.fontSize(28);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#FFFFFF");
      Text.margin({
        "top": 30,
        "bottom": 20
      });
      Text.translate({
        "x": local_1_0.titleAnimated ? 0 : local_1_0.cardTranslateX
      });
      Text.opacity(local_1_0.titleAnimated ? 1 : local_1_0.cardOpacity);
      globalThis.Context.animation(null);
      Text.onAppear(function () {
        local_1_0.titleAnimated = true;
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      __Common__.create();
      __Common__.width("90%");
      __Common__.margin({
        "bottom": 20
      });
    }, __Common__);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*SegmentButton*/;
      if (p1) {
        v0 = new SegmentButton(local_1_0, {
          "options": local_1_0.tabOptions,
          "selectedIndexes": local_1_0.__tabSelectedIndexes
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/FlightDataCalculation.ets",
          "line": 456,
          "col": 9
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "options": local_1_0.tabOptions,
            "selectedIndexes": local_1_0.__tabSelectedIndexes
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {
          "options": local_1_0.tabOptions
        });
      }
    }, {
      "name": "SegmentButton"
    });
    __Common__.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 15
      });
      globalThis.Context.animation({
        "duration": 600,
        "curve": curves.springMotion(0.4, 0.7)
      });
      Column.width("90%");
      Column.padding(20);
      Column.backgroundColor("#33333399");
      Column.borderRadius(15);
      Column.margin({
        "bottom": 20
      });
      Column.translate({
        "x": local_1_0.cardTranslateX
      });
      Column.opacity(local_1_0.cardOpacity);
      globalThis.Context.animation(null);
      Column.visualEffect(new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT
      }).buildEffect());
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      switch (local_1_0.currentCardIndex) {
        case 0:
          local_1_0.ifElseBranchUpdateFunction(0, function () {
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Column.create({
                "space": 20
              });
              Column.width("100%");
              Column.padding(20);
            }, Column);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.justifyContent(FlexAlign.Center);
              Row.padding({
                "top": 20,
                "bottom": 20
              });
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Column.create();
              Column.alignItems(HorizontalAlign.Center);
            }, Column);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("" + local_1_0.hours.toString().padStart(2, "0") + "");
              Text.fontSize(48);
              Text.fontWeight(FontWeight.Bold);
              Text.fontColor("#00FF00");
              Text.contentTransition(ObservedObject.GetRawObject(local_1_0.numberTransition));
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("小时");
              Text.fontSize(14);
              Text.fontColor("#CCCCCC");
              Text.margin({
                "top": 4
              });
            }, Text);
            Text.pop();
            Column.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create(":");
              Text.fontSize(48);
              Text.fontWeight(FontWeight.Bold);
              Text.fontColor("#00FF00");
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Column.create();
              Column.alignItems(HorizontalAlign.Center);
            }, Column);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("" + local_1_0.minutes.toString().padStart(2, "0") + "");
              Text.fontSize(48);
              Text.fontWeight(FontWeight.Bold);
              Text.fontColor("#00FF00");
              Text.contentTransition(ObservedObject.GetRawObject(local_1_0.numberTransition));
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("分钟");
              Text.fontSize(14);
              Text.fontColor("#CCCCCC");
              Text.margin({
                "top": 4
              });
            }, Text);
            Text.pop();
            Column.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create(":");
              Text.fontSize(48);
              Text.fontWeight(FontWeight.Bold);
              Text.fontColor("#00FF00");
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Column.create();
              Column.alignItems(HorizontalAlign.Center);
            }, Column);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("" + local_1_0.seconds.toString().padStart(2, "0") + "");
              Text.fontSize(48);
              Text.fontWeight(FontWeight.Bold);
              Text.fontColor("#00FF00");
              Text.contentTransition(ObservedObject.GetRawObject(local_1_0.numberTransition));
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("秒");
              Text.fontSize(14);
              Text.fontColor("#CCCCCC");
              Text.margin({
                "top": 4
              });
            }, Text);
            Text.pop();
            Column.pop();
            Row.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.justifyContent(FlexAlign.Center);
              Row.margin({
                "top": 20,
                "bottom": 20
              });
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              let v2 /*hdsEffect*/, v6;
              Button.createWithLabel(local_1_0.isTimerRunning ? "暂停" : "开始");
              Button.onClick(function () {
                if (local_1_0.isTimerRunning) {
                  local_1_0.stopTimer();
                } else {
                  local_1_0.startTimer();
                }
              });
              Button.width(120);
              Button.height(50);
              Button.backgroundColor(local_1_0.isTimerRunning ? "#FF9500" : "#007AFF");
              Button.fontColor("#FFFFFF");
              Button.borderRadius(25);
              Button.fontSize(18);
              v2 = new hdsEffect.HdsEffectBuilder();
              v6 = {
                "options": null,
                "illuminatedType": null
              };
              v6.options = {
                "color": Color.White,
                "intensity": local_1_0.timerStartButtonPressed ? 1 : 0,
                "height": 100
              };
              v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
              v2 = v2.pointLight(v6).buildEffect();
              Button.visualEffect(v2);
              Button.onTouch(function (p0) {
                switch (p0.type) {
                  case TouchType.Down:
                    local_1_0.getUIContext().animateTo({
                      "duration": 300,
                      "curve": Curve.FastOutSlowIn
                    }, function () {
                      local_1_0.timerStartButtonPressed = true;
                    });
                    break;
                  case TouchType.Up:
                  case TouchType.Cancel:
                    local_1_0.getUIContext().animateTo({
                      "duration": 300,
                      "curve": Curve.FastOutSlowIn
                    }, function () {
                      local_1_0.timerStartButtonPressed = false;
                    });
                    break;
                }
              });
            }, Button);
            Button.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              let v4 /*hdsEffect*/, v6;
              Button.createWithLabel("重置");
              Button.onClick(function () {
                local_1_0.resetTimer();
              });
              Button.width(120);
              Button.height(50);
              Button.backgroundColor("#FF3B30");
              Button.fontColor("#FFFFFF");
              Button.borderRadius(25);
              Button.fontSize(18);
              Button.margin({
                "left": 20
              });
              v4 = new hdsEffect.HdsEffectBuilder();
              v6 = {
                "options": null,
                "illuminatedType": null
              };
              v6.options = {
                "color": Color.White,
                "intensity": local_1_0.timerResetButtonPressed ? 1 : 0,
                "height": 100
              };
              v6.illuminatedType = hdsEffect.PointLightIlluminatedType.BORDER_CONTENT;
              Button.visualEffect(v4.pointLight(v6).buildEffect());
              Button.onTouch(function (p0) {
                switch (p0.type) {
                  case TouchType.Down:
                    local_1_0.getUIContext().animateTo({
                      "duration": 300,
                      "curve": Curve.FastOutSlowIn
                    }, function () {
                      local_1_0.timerResetButtonPressed = true;
                    });
                    break;
                  case TouchType.Up:
                  case TouchType.Cancel:
                    local_1_0.getUIContext().animateTo({
                      "duration": 300,
                      "curve": Curve.FastOutSlowIn
                    }, function () {
                      local_1_0.timerResetButtonPressed = false;
                    });
                    break;
                }
              });
            }, Button);
            Button.pop();
            Row.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.justifyContent(FlexAlign.Center);
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Circle.create();
              Circle.size({
                "width": 12,
                "height": 12
              });
              Circle.fill(local_1_0.isTimerRunning ? "#00FF00" : "#CCCCCC");
              Circle.margin({
                "right": 8
              });
            }, Circle);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create(local_1_0.isTimerRunning ? "运行中" : "已停止");
              Text.fontSize(16);
              Text.fontColor(local_1_0.isTimerRunning ? "#00FF00" : "#CCCCCC");
            }, Text);
            Text.pop();
            Row.pop();
            Column.pop();
          });
          break;
        case 1:
          local_1_0.ifElseBranchUpdateFunction(1, function () {
            let v8;
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Column.create({
                "space": 20
              });
              Column.width("100%");
              Column.padding(20);
            }, Column);
            v8 = function (p0) {
              local_1_0.lengthValue = p0;
              local_1_0.convertLength();
            };
            local_1_0.InputField.bind(local_1_0)("数值", "", local_1_0.lengthValue, v8);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.alignItems(VerticalAlign.Center);
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("从:");
              Text.fontSize(16);
              Text.fontColor("#FFFFFF");
              Text.width(40);
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Select.create([{
                "value": "米"
              }, {
                "value": "千米"
              }, {
                "value": "厘米"
              }, {
                "value": "毫米"
              }, {
                "value": "英寸"
              }, {
                "value": "英尺"
              }, {
                "value": "码"
              }, {
                "value": "英里"
              }]);
              Select.value(local_1_0.lengthFromUnit);
              Select.onSelect(function (p0) {
                local_1_0.lengthFromUnit = ["米", "千米", "厘米", "毫米", "英寸", "英尺", "码", "英里"][p0];
                local_1_0.convertLength();
              });
              Select.backgroundColor("#44444499");
              Select.borderRadius(8);
              Select.layoutWeight(1);
            }, Select);
            Select.pop();
            Row.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.alignItems(VerticalAlign.Center);
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("到:");
              Text.fontSize(16);
              Text.fontColor("#FFFFFF");
              Text.width(40);
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Select.create([{
                "value": "米"
              }, {
                "value": "千米"
              }, {
                "value": "厘米"
              }, {
                "value": "毫米"
              }, {
                "value": "英寸"
              }, {
                "value": "英尺"
              }, {
                "value": "码"
              }, {
                "value": "英里"
              }]);
              Select.value(local_1_0.lengthToUnit);
              Select.onSelect(function (p0) {
                local_1_0.lengthToUnit = ["米", "千米", "厘米", "毫米", "英寸", "英尺", "码", "英里"][p0];
                local_1_0.convertLength();
              });
              Select.backgroundColor("#44444499");
              Select.borderRadius(8);
              Select.layoutWeight(1);
            }, Select);
            Select.pop();
            Row.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Divider.create();
              Divider.strokeWidth(1);
              Divider.color("#FFFFFF20");
              Divider.margin({
                "top": 10,
                "bottom": 10
              });
            }, Divider);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.margin({
                "top": 10
              });
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("结果:");
              Text.fontSize(18);
              Text.fontColor("#FFFFFF");
              Text.layoutWeight(1);
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create(local_1_0.lengthResult);
              Text.fontSize(26);
              Text.fontWeight(FontWeight.Bold);
              Text.fontColor("#00FF00");
              Text.width(150);
              Text.contentTransition(ObservedObject.GetRawObject(local_1_0.numberTransition));
            }, Text);
            Text.pop();
            Row.pop();
            Column.pop();
          });
          break;
        case 2:
          local_1_0.ifElseBranchUpdateFunction(2, function () {
            let v8;
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Column.create({
                "space": 20
              });
              Column.width("100%");
              Column.padding(20);
            }, Column);
            v8 = function (p0) {
              local_1_0.speedValue = p0;
              local_1_0.convertSpeed();
            };
            local_1_0.InputField.bind(local_1_0)("数值", "", local_1_0.speedValue, v8);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.alignItems(VerticalAlign.Center);
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("从:");
              Text.fontSize(16);
              Text.fontColor("#FFFFFF");
              Text.width(40);
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Select.create([{
                "value": "节"
              }, {
                "value": "公里/小时"
              }, {
                "value": "米/秒"
              }, {
                "value": "英里/小时"
              }, {
                "value": "马赫"
              }]);
              Select.value(local_1_0.speedFromUnit);
              Select.onSelect(function (p0) {
                local_1_0.speedFromUnit = ["节", "公里/小时", "米/秒", "英里/小时", "马赫"][p0];
                local_1_0.convertSpeed();
              });
              Select.backgroundColor("#44444499");
              Select.borderRadius(8);
              Select.layoutWeight(1);
            }, Select);
            Select.pop();
            Row.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.alignItems(VerticalAlign.Center);
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("到:");
              Text.fontSize(16);
              Text.fontColor("#FFFFFF");
              Text.width(40);
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Select.create([{
                "value": "节"
              }, {
                "value": "公里/小时"
              }, {
                "value": "米/秒"
              }, {
                "value": "英里/小时"
              }, {
                "value": "马赫"
              }]);
              Select.value(local_1_0.speedToUnit);
              Select.onSelect(function (p0) {
                local_1_0.speedToUnit = ["节", "公里/小时", "米/秒", "英里/小时", "马赫"][p0];
                local_1_0.convertSpeed();
              });
              Select.backgroundColor("#44444499");
              Select.borderRadius(8);
              Select.layoutWeight(1);
            }, Select);
            Select.pop();
            Row.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Divider.create();
              Divider.strokeWidth(1);
              Divider.color("#FFFFFF20");
              Divider.margin({
                "top": 10,
                "bottom": 10
              });
            }, Divider);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.margin({
                "top": 10
              });
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("结果:");
              Text.fontSize(18);
              Text.fontColor("#FFFFFF");
              Text.layoutWeight(1);
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create(local_1_0.speedResult);
              Text.fontSize(26);
              Text.fontWeight(FontWeight.Bold);
              Text.fontColor("#00FF00");
              Text.width(150);
              Text.contentTransition(ObservedObject.GetRawObject(local_1_0.numberTransition));
            }, Text);
            Text.pop();
            Row.pop();
            Column.pop();
          });
          break;
        case 3:
          local_1_0.ifElseBranchUpdateFunction(3, function () {
            let v8;
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Column.create({
                "space": 20
              });
              Column.width("100%");
              Column.padding(20);
            }, Column);
            v8 = function (p0) {
              local_1_0.weightValue = p0;
              local_1_0.convertWeight();
            };
            local_1_0.InputField.bind(local_1_0)("数值", "", local_1_0.weightValue, v8);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.alignItems(VerticalAlign.Center);
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("从:");
              Text.fontSize(16);
              Text.fontColor("#FFFFFF");
              Text.width(40);
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Select.create([{
                "value": "公斤"
              }, {
                "value": "克"
              }, {
                "value": "吨"
              }, {
                "value": "磅"
              }, {
                "value": "盎司"
              }]);
              Select.value(local_1_0.weightFromUnit);
              Select.onSelect(function (p0) {
                local_1_0.weightFromUnit = ["公斤", "克", "吨", "磅", "盎司"][p0];
                local_1_0.convertWeight();
              });
              Select.backgroundColor("#44444499");
              Select.borderRadius(8);
              Select.layoutWeight(1);
            }, Select);
            Select.pop();
            Row.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.alignItems(VerticalAlign.Center);
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("到:");
              Text.fontSize(16);
              Text.fontColor("#FFFFFF");
              Text.width(40);
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Select.create([{
                "value": "公斤"
              }, {
                "value": "克"
              }, {
                "value": "吨"
              }, {
                "value": "磅"
              }, {
                "value": "盎司"
              }]);
              Select.value(local_1_0.weightToUnit);
              Select.onSelect(function (p0) {
                local_1_0.weightToUnit = ["公斤", "克", "吨", "磅", "盎司"][p0];
                local_1_0.convertWeight();
              });
              Select.backgroundColor("#44444499");
              Select.borderRadius(8);
              Select.layoutWeight(1);
            }, Select);
            Select.pop();
            Row.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Divider.create();
              Divider.strokeWidth(1);
              Divider.color("#FFFFFF20");
              Divider.margin({
                "top": 10,
                "bottom": 10
              });
            }, Divider);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.margin({
                "top": 10
              });
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("结果:");
              Text.fontSize(18);
              Text.fontColor("#FFFFFF");
              Text.layoutWeight(1);
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create(local_1_0.weightResult);
              Text.fontSize(26);
              Text.fontWeight(FontWeight.Bold);
              Text.fontColor("#00FF00");
              Text.width(150);
              Text.contentTransition(ObservedObject.GetRawObject(local_1_0.numberTransition));
            }, Text);
            Text.pop();
            Row.pop();
            Column.pop();
          });
          break;
        case 4:
          local_1_0.ifElseBranchUpdateFunction(4, function () {
            let v8;
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Column.create({
                "space": 20
              });
              Column.width("100%");
              Column.padding(20);
            }, Column);
            v8 = function (p0) {
              local_1_0.tempValue = p0;
              local_1_0.convertTemperature();
            };
            local_1_0.InputField.bind(local_1_0)("数值", "", local_1_0.tempValue, v8);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.alignItems(VerticalAlign.Center);
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("从:");
              Text.fontSize(16);
              Text.fontColor("#FFFFFF");
              Text.width(40);
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Select.create([{
                "value": "摄氏度"
              }, {
                "value": "华氏度"
              }, {
                "value": "开尔文"
              }]);
              Select.value(local_1_0.tempFromUnit);
              Select.onSelect(function (p0) {
                local_1_0.tempFromUnit = ["摄氏度", "华氏度", "开尔文"][p0];
                local_1_0.convertTemperature();
              });
              Select.backgroundColor("#44444499");
              Select.borderRadius(8);
              Select.layoutWeight(1);
            }, Select);
            Select.pop();
            Row.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.alignItems(VerticalAlign.Center);
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("到:");
              Text.fontSize(16);
              Text.fontColor("#FFFFFF");
              Text.width(40);
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Select.create([{
                "value": "摄氏度"
              }, {
                "value": "华氏度"
              }, {
                "value": "开尔文"
              }]);
              Select.value(local_1_0.tempToUnit);
              Select.onSelect(function (p0) {
                local_1_0.tempToUnit = ["摄氏度", "华氏度", "开尔文"][p0];
                local_1_0.convertTemperature();
              });
              Select.backgroundColor("#44444499");
              Select.borderRadius(8);
              Select.layoutWeight(1);
            }, Select);
            Select.pop();
            Row.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Divider.create();
              Divider.strokeWidth(1);
              Divider.color("#FFFFFF20");
              Divider.margin({
                "top": 10,
                "bottom": 10
              });
            }, Divider);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Row.create();
              Row.width("100%");
              Row.margin({
                "top": 10
              });
            }, Row);
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create("结果:");
              Text.fontSize(18);
              Text.fontColor("#FFFFFF");
              Text.layoutWeight(1);
            }, Text);
            Text.pop();
            local_1_0.observeComponentCreation2(function (p0, p1) {
              Text.create(local_1_0.tempResult);
              Text.fontSize(26);
              Text.fontWeight(FontWeight.Bold);
              Text.fontColor("#00FF00");
              Text.width(150);
              Text.contentTransition(ObservedObject.GetRawObject(local_1_0.numberTransition));
            }, Text);
            Text.pop();
            Row.pop();
            Column.pop();
          });
          break;
        default:
          local_1_0.ifElseBranchUpdateFunction(5, function () {});
      }
    }, If);
    If.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v4;
      Column.create();
      v4 = {
        "duration": local_1_0.instructionsAnimated ? 0 : 700,
        "curve": curves.springMotion(0.5, 0.6)
      };
      globalThis.Context.animation(v4);
      Column.width("90%");
      Column.padding(15);
      Column.layoutWeight(1);
      Column.justifyContent(FlexAlign.End);
      Column.translate({
        "y": local_1_0.instructionsAnimated ? 0 : local_1_0.cardTranslateX * 0.2
      });
      Column.opacity(local_1_0.instructionsAnimated ? 1 : local_1_0.cardOpacity);
      globalThis.Context.animation(null);
      Column.onAppear(function () {
        local_1_0.instructionsAnimated = true;
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("使用说明");
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#4cc9f0");
      Text.margin({
        "top": 20,
        "bottom": 10
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("• 点击上方分段按钮切换计算类型");
      Text.fontSize(14);
      Text.fontColor("#CCCCCC");
      Text.textAlign(TextAlign.Start);
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("• 输入所需数据后自动计算结果");
      Text.fontSize(14);
      Text.fontColor("#CCCCCC");
      Text.textAlign(TextAlign.Start);
      Text.width("100%");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("• 计算结果将显示在下方区域");
      Text.fontSize(14);
      Text.fontColor("#CCCCCC");
      Text.textAlign(TextAlign.Start);
      Text.width("100%");
    }, Text);
    Text.pop();
    Column.pop();
    Column.pop();
    Stack.pop();
  }
  InputField(p0, p1, p2, p3, p4) {
    let local_1_0 = p0;
    let local_1_2 = p1;
    let local_1_1 = p2;
    let local_1_3 = p3;
    this.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.alignItems(VerticalAlign.Center);
    }, Row);
    this.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      Text.fontSize(16);
      Text.fontColor("#FFFFFF");
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    this.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "text": local_1_1,
        "placeholder": "请输入" + local_1_2 + ""
      });
      TextInput.fontSize(16);
      TextInput.fontColor("#FFFFFF");
      TextInput.placeholderColor("#AAAAAA");
      TextInput.backgroundColor("#44444499");
      TextInput.borderRadius(8);
      TextInput.width(120);
      TextInput.height(40);
      TextInput.onChange(function (p0) {
        local_1_3(p0);
      });
    }, TextInput);
    Row.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new FlightDataCalculator(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/FlightDataCalculation",
  "pageFullPath": "entry/src/main/ets/pages/FlightDataCalculation",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
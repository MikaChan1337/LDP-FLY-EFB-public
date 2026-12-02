/*
* class name:L&entry/src/main/ets/pages/WeatherPage&;
* Source code created from a .abc file.
*/
import { HdsNavigation } from "@hms:hds.hdsBaseComponent";
import { HdsNavigationTitleMode } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import dataPreferences from "@ohos:data.preferences";
import { fetchAndParseWeather } from "@normalized:N&&&entry/src/main/ets/utils/weatherService&";
import { hdsEffect } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import notification from "@ohos:notification";
import promptAction from "@ohos:promptAction";
import textToSpeech from "@hms:ai.textToSpeech";
import uiMaterial from "@ohos:arkui.uiMaterial";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class WeatherPage extends ViewPU {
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
    v1.__airportIcao = new ObservedPropertySimplePU("", v1, "airportIcao");
    v1.__resultText = new ObservedPropertySimplePU("请输入ICAO代码并点击查询", v1, "resultText");
    v1.__isLoading = new ObservedPropertySimplePU(false, v1, "isLoading");
    v1.__isFocused = new ObservedPropertySimplePU(false, v1, "isFocused");
    v1.__historyList = new ObservedPropertyObjectPU([], v1, "historyList");
    v1.__showHistory = new ObservedPropertySimplePU(false, v1, "showHistory");
    v1.__autoRefresh = new ObservedPropertySimplePU(false, v1, "autoRefresh");
    v1.__refreshInterval = new ObservedPropertySimplePU(5, v1, "refreshInterval");
    v1.__refreshIndicator = new ObservedPropertySimplePU(false, v1, "refreshIndicator");
    v1.__isPlaying = new ObservedPropertySimplePU(false, v1, "isPlaying");
    v1.__currentLanguage = new ObservedPropertySimplePU("zh", v1, "currentLanguage");
    v1.__ttsEngine = new ObservedPropertyObjectPU(null, v1, "ttsEngine");
    v1.__atisContent = new ObservedPropertyObjectPU({
      "zh": "",
      "en": ""
    }, v1, "atisContent");
    v1.__contentOpacity = new ObservedPropertySimplePU(1, v1, "contentOpacity");
    v1.__headerScale = new ObservedPropertySimplePU(1, v1, "headerScale");
    v1.__inputScale = new ObservedPropertySimplePU(1, v1, "inputScale");
    v1.__buttonScale = new ObservedPropertySimplePU(1, v1, "buttonScale");
    v1.__sectionTranslateY = new ObservedPropertySimplePU(50, v1, "sectionTranslateY");
    v1.__sectionOpacity = new ObservedPropertySimplePU(0, v1, "sectionOpacity");
    v1.__keyWeatherInfo = new ObservedPropertyObjectPU({
      "airport": "",
      "wind": "",
      "visibility": "",
      "temperature": "",
      "dewPoint": "",
      "qnh": ""
    }, v1, "keyWeatherInfo");
    v1.__is_edit = new ObservedPropertySimplePU(false, v1, "is_edit");
    v1.__favoritesList = new ObservedPropertyObjectPU([], v1, "favoritesList");
    v1.__refreshHistory = new ObservedPropertyObjectPU([], v1, "refreshHistory");
    v1.__flowLightController = new ObservedPropertyObjectPU(new hdsEffect.ShaderEffectController(), v1, "flowLightController");
    v1.__atisCardFlowLightController = new ObservedPropertyObjectPU(new hdsEffect.ShaderEffectController(), v1, "atisCardFlowLightController");
    v1.__favoriteButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "favoriteButtonLightIntensity");
    v1.__favoriteButtonTargetIntensity = new ObservedPropertySimplePU(0, v1, "favoriteButtonTargetIntensity");
    v1.__favoriteButtonIlluminatedType = new ObservedPropertySimplePU(hdsEffect.PointLightIlluminatedType.BORDER_CONTENT, v1, "favoriteButtonIlluminatedType");
    v1.__refreshButtonLightIntensity = new ObservedPropertySimplePU(0, v1, "refreshButtonLightIntensity");
    v1.__refreshButtonTargetIntensity = new ObservedPropertySimplePU(0, v1, "refreshButtonTargetIntensity");
    v1.__generalLightIntensity = new ObservedPropertySimplePU(0, v1, "generalLightIntensity");
    v1.preferences = null;
    v1.refreshTimer = null;
    v1.lastMetar = "";
    v1.searchController = new SearchController();
    v1.lightAnimationTimer = null;
    v1.scrollerForScroll = new Scroller();
    v1.setInitiallyProvidedValue(p1);
    v1.finalizeConstruction();
    return v1;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.airportIcao !== undefined) {
      this.airportIcao = p0.airportIcao;
    }
    if (p0.resultText !== undefined) {
      this.resultText = p0.resultText;
    }
    if (p0.isLoading !== undefined) {
      this.isLoading = p0.isLoading;
    }
    if (p0.isFocused !== undefined) {
      this.isFocused = p0.isFocused;
    }
    if (p0.historyList !== undefined) {
      this.historyList = p0.historyList;
    }
    if (p0.showHistory !== undefined) {
      this.showHistory = p0.showHistory;
    }
    if (p0.autoRefresh !== undefined) {
      this.autoRefresh = p0.autoRefresh;
    }
    if (p0.refreshInterval !== undefined) {
      this.refreshInterval = p0.refreshInterval;
    }
    if (p0.refreshIndicator !== undefined) {
      this.refreshIndicator = p0.refreshIndicator;
    }
    if (p0.isPlaying !== undefined) {
      this.isPlaying = p0.isPlaying;
    }
    if (p0.currentLanguage !== undefined) {
      this.currentLanguage = p0.currentLanguage;
    }
    if (p0.ttsEngine !== undefined) {
      this.ttsEngine = p0.ttsEngine;
    }
    if (p0.atisContent !== undefined) {
      this.atisContent = p0.atisContent;
    }
    if (p0.contentOpacity !== undefined) {
      this.contentOpacity = p0.contentOpacity;
    }
    if (p0.headerScale !== undefined) {
      this.headerScale = p0.headerScale;
    }
    if (p0.inputScale !== undefined) {
      this.inputScale = p0.inputScale;
    }
    if (p0.buttonScale !== undefined) {
      this.buttonScale = p0.buttonScale;
    }
    if (p0.sectionTranslateY !== undefined) {
      this.sectionTranslateY = p0.sectionTranslateY;
    }
    if (p0.sectionOpacity !== undefined) {
      this.sectionOpacity = p0.sectionOpacity;
    }
    if (p0.keyWeatherInfo !== undefined) {
      this.keyWeatherInfo = p0.keyWeatherInfo;
    }
    if (p0.is_edit !== undefined) {
      this.is_edit = p0.is_edit;
    }
    if (p0.favoritesList !== undefined) {
      this.favoritesList = p0.favoritesList;
    }
    if (p0.refreshHistory !== undefined) {
      this.refreshHistory = p0.refreshHistory;
    }
    if (p0.flowLightController !== undefined) {
      this.flowLightController = p0.flowLightController;
    }
    if (p0.atisCardFlowLightController !== undefined) {
      this.atisCardFlowLightController = p0.atisCardFlowLightController;
    }
    if (p0.favoriteButtonLightIntensity !== undefined) {
      this.favoriteButtonLightIntensity = p0.favoriteButtonLightIntensity;
    }
    if (p0.favoriteButtonTargetIntensity !== undefined) {
      this.favoriteButtonTargetIntensity = p0.favoriteButtonTargetIntensity;
    }
    if (p0.favoriteButtonIlluminatedType !== undefined) {
      this.favoriteButtonIlluminatedType = p0.favoriteButtonIlluminatedType;
    }
    if (p0.refreshButtonLightIntensity !== undefined) {
      this.refreshButtonLightIntensity = p0.refreshButtonLightIntensity;
    }
    if (p0.refreshButtonTargetIntensity !== undefined) {
      this.refreshButtonTargetIntensity = p0.refreshButtonTargetIntensity;
    }
    if (p0.generalLightIntensity !== undefined) {
      this.generalLightIntensity = p0.generalLightIntensity;
    }
    if (p0.preferences !== undefined) {
      this.preferences = p0.preferences;
    }
    if (p0.refreshTimer !== undefined) {
      this.refreshTimer = p0.refreshTimer;
    }
    if (p0.lastMetar !== undefined) {
      this.lastMetar = p0.lastMetar;
    }
    if (p0.searchController !== undefined) {
      this.searchController = p0.searchController;
    }
    if (p0.lightAnimationTimer !== undefined) {
      this.lightAnimationTimer = p0.lightAnimationTimer;
    }
    if (p0.scrollerForScroll !== undefined) {
      this.scrollerForScroll = p0.scrollerForScroll;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__airportIcao.purgeDependencyOnElmtId(p0);
    this.__resultText.purgeDependencyOnElmtId(p0);
    this.__isLoading.purgeDependencyOnElmtId(p0);
    this.__isFocused.purgeDependencyOnElmtId(p0);
    this.__historyList.purgeDependencyOnElmtId(p0);
    this.__showHistory.purgeDependencyOnElmtId(p0);
    this.__autoRefresh.purgeDependencyOnElmtId(p0);
    this.__refreshInterval.purgeDependencyOnElmtId(p0);
    this.__refreshIndicator.purgeDependencyOnElmtId(p0);
    this.__isPlaying.purgeDependencyOnElmtId(p0);
    this.__currentLanguage.purgeDependencyOnElmtId(p0);
    this.__ttsEngine.purgeDependencyOnElmtId(p0);
    this.__atisContent.purgeDependencyOnElmtId(p0);
    this.__contentOpacity.purgeDependencyOnElmtId(p0);
    this.__headerScale.purgeDependencyOnElmtId(p0);
    this.__inputScale.purgeDependencyOnElmtId(p0);
    this.__buttonScale.purgeDependencyOnElmtId(p0);
    this.__sectionTranslateY.purgeDependencyOnElmtId(p0);
    this.__sectionOpacity.purgeDependencyOnElmtId(p0);
    this.__keyWeatherInfo.purgeDependencyOnElmtId(p0);
    this.__is_edit.purgeDependencyOnElmtId(p0);
    this.__favoritesList.purgeDependencyOnElmtId(p0);
    this.__refreshHistory.purgeDependencyOnElmtId(p0);
    this.__flowLightController.purgeDependencyOnElmtId(p0);
    this.__atisCardFlowLightController.purgeDependencyOnElmtId(p0);
    this.__favoriteButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__favoriteButtonTargetIntensity.purgeDependencyOnElmtId(p0);
    this.__favoriteButtonIlluminatedType.purgeDependencyOnElmtId(p0);
    this.__refreshButtonLightIntensity.purgeDependencyOnElmtId(p0);
    this.__refreshButtonTargetIntensity.purgeDependencyOnElmtId(p0);
    this.__generalLightIntensity.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__airportIcao.aboutToBeDeleted();
    this.__resultText.aboutToBeDeleted();
    this.__isLoading.aboutToBeDeleted();
    this.__isFocused.aboutToBeDeleted();
    this.__historyList.aboutToBeDeleted();
    this.__showHistory.aboutToBeDeleted();
    this.__autoRefresh.aboutToBeDeleted();
    this.__refreshInterval.aboutToBeDeleted();
    this.__refreshIndicator.aboutToBeDeleted();
    this.__isPlaying.aboutToBeDeleted();
    this.__currentLanguage.aboutToBeDeleted();
    this.__ttsEngine.aboutToBeDeleted();
    this.__atisContent.aboutToBeDeleted();
    this.__contentOpacity.aboutToBeDeleted();
    this.__headerScale.aboutToBeDeleted();
    this.__inputScale.aboutToBeDeleted();
    this.__buttonScale.aboutToBeDeleted();
    this.__sectionTranslateY.aboutToBeDeleted();
    this.__sectionOpacity.aboutToBeDeleted();
    this.__keyWeatherInfo.aboutToBeDeleted();
    this.__is_edit.aboutToBeDeleted();
    this.__favoritesList.aboutToBeDeleted();
    this.__refreshHistory.aboutToBeDeleted();
    this.__flowLightController.aboutToBeDeleted();
    this.__atisCardFlowLightController.aboutToBeDeleted();
    this.__favoriteButtonLightIntensity.aboutToBeDeleted();
    this.__favoriteButtonTargetIntensity.aboutToBeDeleted();
    this.__favoriteButtonIlluminatedType.aboutToBeDeleted();
    this.__refreshButtonLightIntensity.aboutToBeDeleted();
    this.__refreshButtonTargetIntensity.aboutToBeDeleted();
    this.__generalLightIntensity.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get airportIcao() {
    return this.__airportIcao.get();
  }
  set airportIcao(p0) {
    this.__airportIcao.set(p0);
  }
  get resultText() {
    return this.__resultText.get();
  }
  set resultText(p0) {
    this.__resultText.set(p0);
  }
  get isLoading() {
    return this.__isLoading.get();
  }
  set isLoading(p0) {
    this.__isLoading.set(p0);
  }
  get isFocused() {
    return this.__isFocused.get();
  }
  set isFocused(p0) {
    this.__isFocused.set(p0);
  }
  get historyList() {
    return this.__historyList.get();
  }
  set historyList(p0) {
    this.__historyList.set(p0);
  }
  get showHistory() {
    return this.__showHistory.get();
  }
  set showHistory(p0) {
    this.__showHistory.set(p0);
  }
  get autoRefresh() {
    return this.__autoRefresh.get();
  }
  set autoRefresh(p0) {
    this.__autoRefresh.set(p0);
  }
  get refreshInterval() {
    return this.__refreshInterval.get();
  }
  set refreshInterval(p0) {
    this.__refreshInterval.set(p0);
  }
  get refreshIndicator() {
    return this.__refreshIndicator.get();
  }
  set refreshIndicator(p0) {
    this.__refreshIndicator.set(p0);
  }
  get isPlaying() {
    return this.__isPlaying.get();
  }
  set isPlaying(p0) {
    this.__isPlaying.set(p0);
  }
  get currentLanguage() {
    return this.__currentLanguage.get();
  }
  set currentLanguage(p0) {
    this.__currentLanguage.set(p0);
  }
  get ttsEngine() {
    return this.__ttsEngine.get();
  }
  set ttsEngine(p0) {
    this.__ttsEngine.set(p0);
  }
  get atisContent() {
    return this.__atisContent.get();
  }
  set atisContent(p0) {
    this.__atisContent.set(p0);
  }
  get contentOpacity() {
    return this.__contentOpacity.get();
  }
  set contentOpacity(p0) {
    this.__contentOpacity.set(p0);
  }
  get headerScale() {
    return this.__headerScale.get();
  }
  set headerScale(p0) {
    this.__headerScale.set(p0);
  }
  get inputScale() {
    return this.__inputScale.get();
  }
  set inputScale(p0) {
    this.__inputScale.set(p0);
  }
  get buttonScale() {
    return this.__buttonScale.get();
  }
  set buttonScale(p0) {
    this.__buttonScale.set(p0);
  }
  get sectionTranslateY() {
    return this.__sectionTranslateY.get();
  }
  set sectionTranslateY(p0) {
    this.__sectionTranslateY.set(p0);
  }
  get sectionOpacity() {
    return this.__sectionOpacity.get();
  }
  set sectionOpacity(p0) {
    this.__sectionOpacity.set(p0);
  }
  get keyWeatherInfo() {
    return this.__keyWeatherInfo.get();
  }
  set keyWeatherInfo(p0) {
    this.__keyWeatherInfo.set(p0);
  }
  get is_edit() {
    return this.__is_edit.get();
  }
  set is_edit(p0) {
    this.__is_edit.set(p0);
  }
  get favoritesList() {
    return this.__favoritesList.get();
  }
  set favoritesList(p0) {
    this.__favoritesList.set(p0);
  }
  get refreshHistory() {
    return this.__refreshHistory.get();
  }
  set refreshHistory(p0) {
    this.__refreshHistory.set(p0);
  }
  get flowLightController() {
    return this.__flowLightController.get();
  }
  set flowLightController(p0) {
    this.__flowLightController.set(p0);
  }
  get atisCardFlowLightController() {
    return this.__atisCardFlowLightController.get();
  }
  set atisCardFlowLightController(p0) {
    this.__atisCardFlowLightController.set(p0);
  }
  get favoriteButtonLightIntensity() {
    return this.__favoriteButtonLightIntensity.get();
  }
  set favoriteButtonLightIntensity(p0) {
    this.__favoriteButtonLightIntensity.set(p0);
  }
  get favoriteButtonTargetIntensity() {
    return this.__favoriteButtonTargetIntensity.get();
  }
  set favoriteButtonTargetIntensity(p0) {
    this.__favoriteButtonTargetIntensity.set(p0);
  }
  get favoriteButtonIlluminatedType() {
    return this.__favoriteButtonIlluminatedType.get();
  }
  set favoriteButtonIlluminatedType(p0) {
    this.__favoriteButtonIlluminatedType.set(p0);
  }
  get refreshButtonLightIntensity() {
    return this.__refreshButtonLightIntensity.get();
  }
  set refreshButtonLightIntensity(p0) {
    this.__refreshButtonLightIntensity.set(p0);
  }
  get refreshButtonTargetIntensity() {
    return this.__refreshButtonTargetIntensity.get();
  }
  set refreshButtonTargetIntensity(p0) {
    this.__refreshButtonTargetIntensity.set(p0);
  }
  get generalLightIntensity() {
    return this.__generalLightIntensity.get();
  }
  set generalLightIntensity(p0) {
    this.__generalLightIntensity.set(p0);
  }
  static getEntryName() {
    return "WeatherPage";
  }
  aboutToAppear() {
    let local_1_0 = this;
    local_1_0.loadPreferences();
    setTimeout(function () {
      local_1_0.sectionTranslateY = 0;
      local_1_0.sectionOpacity = 1;
    }, 100);
    local_1_0.startLightAnimation();
  }
  aboutToDisappear() {
    this.clearRefreshTimer();
    this.stopTtsPlayback();
    this.stopLightAnimation();
  }
  async loadPreferences() {
    let v0, v5 /*dataPreferences*/, v6, v7;
    try {
      this.preferences = await dataPreferences.getPreferences(getContext(), "userPrefs");
      v5 = await this.preferences.get("historyList", []);
      v6 = await this.preferences.get("autoRefresh", false);
      v7 = await this.preferences.get("refreshInterval", 5);
      v0 = await this.preferences.get("favoritesList", []);
      this.historyList = v5;
      this.autoRefresh = v6;
      this.refreshInterval = v7;
      this.favoritesList = v0;
    } catch (catchAcc) {
      console.error("Failed to load preferences:", catchAcc);
    }
    return undefined;
  }
  async savePreferences() {
    if (!this.preferences) {
      return undefined;
    }
    try {
      await this.preferences.put("historyList", this.historyList);
      await this.preferences.put("autoRefresh", this.autoRefresh);
      await this.preferences.put("refreshInterval", this.refreshInterval);
      await this.preferences.put("favoritesList", this.favoritesList);
      await this.preferences.flush();
    } catch (catchAcc) {
      console.error("Failed to save preferences:", catchAcc);
    }
    return undefined;
  }
  saveToHistory(p0) {
    let v2;
    let v0 = 0;
    let v1 = false;
    for (v2 = 0; v2 < this.historyList.length; v2 += 1) {
      if (this.historyList[v2] === p0) {
        v1 = true;
        break;
      }
    }
    if (!v1) {
      v2 = [p0];
      while (v0 < this.historyList.length && v2.length < 10) {
        v2.push(this.historyList[v0]);
        v0 += 1;
      }
      this.historyList = v2;
      this.savePreferences();
    }
  }
  toggleFavorite(p0) {
    let v1;
    if (!p0) {
      return;
    }
    v1 = this.favoritesList.indexOf(p0);
    if (v1 > -1) {
      this.favoritesList.splice(v1, 1);
      promptAction.showToast({
        "message": "已取消收藏",
        "duration": 2000
      });
    } else {
      if (this.favoritesList.length >= 10) {
        this.favoritesList.pop();
      }
      this.favoritesList.unshift(p0);
      promptAction.showToast({
        "message": "已添加到收藏",
        "duration": 2000
      });
    }
    this.savePreferences();
    return;
  }
  setAutoRefresh(p0) {
    this.autoRefresh = p0;
    if (p0) {
      this.startRefreshTimer();
      promptAction.showToast({
        "message": "自动刷新已启用，每" + this.refreshInterval + "分钟刷新一次",
        "duration": 3000
      });
    } else {
      this.clearRefreshTimer();
    }
    this.savePreferences();
  }
  startRefreshTimer() {
    let local_1_0 = this;
    local_1_0.clearRefreshTimer();
    if (local_1_0.airportIcao && local_1_0.airportIcao.length === 4) {
      local_1_0.refreshTimer = setTimeout(function () {
        local_1_0.refreshIndicator = true;
        local_1_0.fetchWeatherData(local_1_0.airportIcao, true);
        local_1_0.refreshIndicator = false;
        local_1_0.startRefreshTimer();
      }, local_1_0.refreshInterval * 60 * 1000);
    }
  }
  clearRefreshTimer() {
    if (this.refreshTimer) {
      clearTimeout(this.refreshTimer);
      this.refreshTimer = null;
    }
  }
  startLightAnimation() {
    let local_1_0 = this;
    local_1_0.lightAnimationTimer = setInterval(function () {
      if (Math.abs(local_1_0.favoriteButtonLightIntensity - local_1_0.favoriteButtonTargetIntensity) > 0.1) {
        local_1_0.favoriteButtonLightIntensity = local_1_0.favoriteButtonLightIntensity + (local_1_0.favoriteButtonTargetIntensity - local_1_0.favoriteButtonLightIntensity) * 0.1;
      } else {
        local_1_0.favoriteButtonLightIntensity = local_1_0.favoriteButtonTargetIntensity;
      }
      if (Math.abs(local_1_0.refreshButtonLightIntensity - local_1_0.refreshButtonTargetIntensity) > 0.1) {
        local_1_0.refreshButtonLightIntensity = local_1_0.refreshButtonLightIntensity + (local_1_0.refreshButtonTargetIntensity - local_1_0.refreshButtonLightIntensity) * 0.1;
      } else {
        local_1_0.refreshButtonLightIntensity = local_1_0.refreshButtonTargetIntensity;
      }
      local_1_0.generalLightIntensity = 5 + Math.sin(Date.now() / 1000) * 2;
    }, 16);
  }
  stopLightAnimation() {
    if (this.lightAnimationTimer) {
      clearInterval(this.lightAnimationTimer);
      this.lightAnimationTimer = null;
    }
  }
  initTtsEngine() {
    let local_1_0 = this;
    textToSpeech.createEngine({
      "language": "zh-CN",
      "person": 0,
      "online": 1,
      "extraParams": {
        "style": "interaction-broadcast",
        "locate": "CN",
        "name": "EngineName",
        "focusStrategy": "share"
      }
    }, function (p0, p1) {
      if (!p0) {
        local_1_0.ttsEngine = p1;
      } else {
        console.error("Failed to create TTS engine:", p0?.message);
      }
    });
  }
  speakText(p0, p1, p2, p3) {
    let local_1_0 = p3;
    p1.setListener({
      "onStart": function (p0, p1) {
        console.log("TTS onStart");
        if (local_1_0) {
          local_1_0("start");
        }
      },
      "onComplete": function (p0, p1) {
        console.log("TTS onComplete");
        if (local_1_0) {
          local_1_0("complete");
        }
      },
      "onStop": function (p0, p1) {
        console.log("TTS onStop");
        if (local_1_0) {
          local_1_0("stop");
        }
      },
      "onData": function (p0, p1, p2) {
        console.log("TTS onData");
      },
      "onError": function (p0, p1, p2) {
        console.log("TTS onError: " + p1 + " - " + p2 + "");
        if (local_1_0) {
          local_1_0("error");
        }
      }
    });
    p1.speak(p0, {
      "requestId": "atis-" + Date.now(),
      "extraParams": {
        "queueMode": 0,
        "speed": 1,
        "volume": 2,
        "pitch": 1,
        "languageContext": p2,
        "audioType": "pcm",
        "soundChannel": 3,
        "playType": 1,
        "focusStrategy": "share"
      }
    });
  }
  convertToPhoneticNumbers(p0) {
    let local_1_0 = new Map([["0", "洞"], ["1", "幺"], ["2", "两"], ["3", "三"], ["4", "四"], ["5", "五"], ["6", "六"], ["7", "拐"], ["8", "八"], ["9", "九"]]);
    return p0.replace(new RegExp("\\d", "g"), function (p0) {
      let acc = local_1_0.get(p0);
      if (acc) {
        p0 = acc;
      }
      return p0;
    });
  }
  processAtisText(p0) {
    return this.convertToPhoneticNumbers(p0).replace(new RegExp("([洞幺两三四五六拐八九]+)", "g"), function (p0) {
      let v2;
      let v1 = "";
      for (v2 = 0; v2 < p0.length; v2 += 1) {
        if (v2 > 0) {
          v1 += "[p1]";
        }
        v1 += p0.charAt(v2);
      }
      return v1;
    });
  }
  playChineseAtis() {
    let local_1_0 = this;
    local_1_0.stopTtsPlayback();
    local_1_0.currentLanguage = "zh";
    local_1_0.isPlaying = true;
    if (!local_1_0.ttsEngine) {
      local_1_0.initTtsEngine();
    }
    setTimeout(function () {
      let v5;
      if (local_1_0.ttsEngine && local_1_0.atisContent.zh) {
        v5 = function (p0) {
          switch (p0) {
            case "complete":
            case "stop":
            case "error":
              local_1_0.isPlaying = false;
              break;
          }
        };
        local_1_0.speakText(local_1_0.processAtisText(local_1_0.atisContent.zh), local_1_0.ttsEngine, "zh-CN", v5);
      } else {
        local_1_0.isPlaying = false;
      }
    }, 500);
  }
  playEnglishAtis() {
    let local_1_0 = this;
    local_1_0.stopTtsPlayback();
    local_1_0.currentLanguage = "en";
    local_1_0.isPlaying = true;
    if (!local_1_0.ttsEngine) {
      local_1_0.initTtsEngine();
    }
    setTimeout(function () {
      let v5;
      if (local_1_0.ttsEngine && local_1_0.atisContent.en) {
        v5 = function (p0) {
          switch (p0) {
            case "complete":
            case "stop":
            case "error":
              local_1_0.isPlaying = false;
              break;
          }
        };
        local_1_0.speakText(local_1_0.processAtisText(local_1_0.atisContent.en), local_1_0.ttsEngine, "zh-CN", v5);
      } else {
        local_1_0.isPlaying = false;
      }
    }, 500);
  }
  stopTtsPlayback() {
    if (this.ttsEngine) {
      try {
        if (this.ttsEngine.isBusy()) {
          this.ttsEngine.stop();
        }
      } catch (catchAcc) {
        console.error("Error stopping TTS engine:", catchAcc);
      }
    }
    this.isPlaying = false;
  }
  restartRefreshTimer() {
    this.clearRefreshTimer();
    this.startRefreshTimer();
  }
  getIntervalDisplayValue() {
    switch (this.refreshInterval) {
      case 1:
        return "1分钟";
      case 2:
        return "2分钟";
      case 5:
        return "5分钟";
      case 10:
        return "10分钟";
      case 15:
        return "15分钟";
      case 30:
        return "30分钟";
      default:
        return "" + this.refreshInterval + "分钟";
    }
  }
  formatTimeForDisplay(p0) {
    return new Date(p0).toLocaleTimeString("zh-CN");
  }
  togglePlayback() {
    if (this.isPlaying) {
      this.stopTtsPlayback();
    } else if (this.currentLanguage === "zh") {
      this.playChineseAtis();
    } else {
      this.playEnglishAtis();
    }
  }
  extractAtisContent(p0) {
    let v2;
    let v1 = p0.match(new RegExp("中文ATIS播报\\s*([\\s\\S]*?)\\s*English ATIS broadcast"));
    v1 = v1 && v1[1] ? v1[1].trim() : "";
    v2 = p0.match(new RegExp("English ATIS broadcast\\s*([\\s\\S]*?)(?:\\s*查询结果|$)"));
    this.atisContent = {
      "zh": v1,
      "en": v2 && v2[1] ? v2[1].trim() : ""
    };
  }
  showLocalNotification(p0, p1) {
    let v1 /*notification*/, v2;
    try {
      v1 = new Map();
      v1.set("ZGGG", "广州白云国际机场");
      v1.set("ZGSZ", "深圳宝安国际机场");
      v1.set("ZSHC", "杭州萧山国际机场");
      v1.set("ZSPD", "上海浦东国际机场");
      v1.set("ZSSS", "上海虹桥国际机场");
      v1.set("ZBAA", "北京首都国际机场");
      v1.set("ZBAD", "北京大兴国际机场");
      v1 = v1.get(p0) || "" + p0 + "机场";
      v2 = {
        "title": "LDP FLY EFB气象更新提醒",
        "text": null
      };
      v1 = "" + v1 + "气象更新:" + p1;
      v2.text = v1 + "";
      v2 = {
        "id": 1,
        "content": {
          "contentType": 1,
          "normal": v2
        },
        "slotType": 1
      };
      notification.publish(v2).then(function () {
        console.info("Notification published successfully");
      }).catch(function (p0) {
        console.error("Failed to publish notification: " + p0.message);
      });
    } catch (catchAcc) {
      console.error("Error showing local notification:", catchAcc.message);
    }
  }
  beautifyOutput(p0, p1) {
    let v1, v2, v3;
    let v0 = new Map();
    v0.set("ZGGG", "广州白云国际机场");
    v0.set("ZGSZ", "深圳宝安国际机场");
    v0.set("ZSHC", "杭州萧山国际机场");
    v0.set("ZSPD", "上海浦东国际机场");
    v0.set("ZSSS", "上海虹桥国际机场");
    v0.set("ZBAA", "北京首都国际机场");
    v0.set("ZBAD", "北京大兴国际机场");
    v0 = v0.get(p0) || "" + p0 + "机场";
    v1 = 0;
    v2 = new Date().toLocaleString("zh-CN");
    v0 = "====================================\n" + ("                 " + v0 + "气象报告\n") + "====================================\n\n" + ("机场代码: " + p0 + "\n") + ("报告时间: " + v2 + "\n\n") + "====================================\n" + "                            详细气象信息\n" + "====================================\n\n";
    for (v3 = p1.split("\n\n"); v1 < v3.length; v1 += 1) {
      if (v3[v1].trim() !== "") {
        v0 += v3[v1].trim() + "\n\n";
      }
    }
    return v0 + "====================================\n" + ("            报告结束 " + v2 + "\n") + "====================================\n";
  }
  parseKeyWeatherInfo(p0) {
    let v0, v3;
    this.keyWeatherInfo = {
      "airport": "",
      "wind": "",
      "visibility": "",
      "temperature": "",
      "dewPoint": "",
      "qnh": ""
    };
    v0 = p0.match(new RegExp("原始 METAR 报告\\s*([A-Z0-9\\s]+)"));
    if (v0) {
      if (!v0[1]) {
        return;
      }
      this.keyWeatherInfo.airport = v0[1].trim().split(" ")[0] || "";
      v0 = p0.match(new RegExp("风向风速:\\s*([^\\n]+)"));
      if (v0 && v0[1]) {
        v0 = v0[1].trim();
        v3 = v0.match(new RegExp("(\\d+)°，(\\d+)m", "s"));
        if (v3 && v3.length >= 3) {
          v0 = v3[1];
          v3 = v3[2];
          v0 = "" + v0 + "°/" + v3;
          this.keyWeatherInfo.wind = v0 + "m/s";
        } else {
          this.keyWeatherInfo.wind = v0;
        }
      }
      v0 = p0.match(new RegExp("能见度:\\s*([^\\n]+)"));
      if (v0 && v0[1]) {
        this.keyWeatherInfo.visibility = v0[1].trim();
      }
      v0 = p0.match(new RegExp("温度\\/露点:\\s*([^\\n]+)"));
      if (v0 && v0[1]) {
        v0 = v0[1];
        v0 = v0.trim();
        v0 = v0.split("/");
        if (v0.length >= 2) {
          this.keyWeatherInfo.temperature = v0[0].replace("℃", "").trim();
          this.keyWeatherInfo.dewPoint = v0[1].replace("℃", "").trim();
        }
      }
      v0 = p0.match(new RegExp("修正海压:\\s*QNH\\s*([^\\s\\n]+)"));
      if (v0 && v0[1]) {
        this.keyWeatherInfo.qnh = v0[1].trim();
      }
    }
    return;
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      HdsNavigation.create(new NavPathStack(), {
        "moduleName": "entry",
        "pagePath": "entry/src/main/ets/pages/WeatherPage",
        "isUserCreateStack": false
      });
      HdsNavigation.mode(NavigationMode.Stack);
      HdsNavigation.titleBar({
        "content": {
          "title": {
            "mainTitle": "气象查询"
          }
        },
        "style": {
          "scrollEffectOpts": {
            "enableScrollEffect": false,
            "scrollEffectType": ScrollEffectType.GRADIENT_BLUR
          },
          "systemMaterialEffect": {
            "materialType": hdsMaterial.MaterialType.ADAPTIVE,
            "materialLevel": hdsMaterial.MaterialLevel.EXQUISITE
          }
        },
        "avoidLayoutSafeArea": false,
        "enableComponentSafeArea": false
      });
      HdsNavigation.bindToScrollable([local_1_0.scrollerForScroll]);
      HdsNavigation.hideBackButton(false);
      HdsNavigation.titleMode(HdsNavigationTitleMode.MINI);
      HdsNavigation.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP, LayoutSafeAreaEdge.BOTTOM]);
    }, HdsNavigation);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Scroll.create(local_1_0.scrollerForScroll);
      Scroll.clipContent(ContentClipMode.SAFE_AREA);
      Scroll.height("100%");
    }, Scroll);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "left": 15,
        "right": 15,
        "bottom": 15
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Blank.create();
      Blank.height(120);
    }, Blank);
    Blank.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut,
        "delay": 100
      });
      Column.width("100%");
      Column.backgroundColor("#262626");
      Column.borderRadius(15);
      Column.padding({
        "top": 15,
        "bottom": 15
      });
      Column.margin({
        "bottom": 15
      });
      Column.translate({
        "y": local_1_0.sectionTranslateY
      });
      Column.opacity(local_1_0.sectionOpacity);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("机场查询");
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut
      });
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#cccccc");
      Text.width("100%");
      Text.padding({
        "left": 20
      });
      Text.textAlign(TextAlign.Start);
      Text.translate({
        "y": local_1_0.sectionTranslateY
      });
      Text.opacity(local_1_0.sectionOpacity);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create({
        "space": 15
      });
      Row.width("90%");
      Row.padding({
        "top": 10
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (!local_1_0.is_edit) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Button.createWithLabel("󰃇");
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.EaseInOut
            });
            Button.fontSize(16);
            Button.fontColor("#ffffff");
            Button.backgroundColor("#4CAF50");
            Button.borderRadius(16);
            Button.width(60);
            Button.height(40);
            v2 = TransitionEffect.OPACITY.animation({
              "duration": 500,
              "curve": Curve.Ease
            }).combine(TransitionEffect.move(TransitionEdge.START));
            Button.transition(v2);
            Button.onClick(function () {
              if (local_1_0.airportIcao && local_1_0.airportIcao.length === 4) {
                local_1_0.fetchWeatherData(local_1_0.airportIcao);
                promptAction.showToast({
                  "message": "正在刷新数据...",
                  "duration": 2000
                });
                local_1_0.refreshButtonTargetIntensity = 25;
                setTimeout(function () {
                  local_1_0.refreshButtonTargetIntensity = 0;
                }, 1000);
              } else {
                promptAction.showToast({
                  "message": "请输入有效的ICAO代码",
                  "duration": 2000
                });
              }
            });
            Button.onTouch(function (p0) {
              if (p0.type === TouchType.Down) {
                local_1_0.refreshButtonTargetIntensity = 15;
              } else if (p0.type === TouchType.Up) {
                local_1_0.refreshButtonTargetIntensity = 0;
              }
            });
            Button.scale({
              "x": 1,
              "y": 1
            });
            globalThis.Context.animation(null);
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "color": Color.Green,
                "intensity": local_1_0.refreshButtonLightIntensity,
                "height": 100
              }
            }).buildEffect();
            Button.visualEffect(v2);
          }, Button);
          Button.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v3 /*hdsEffect*/;
      Search.create({
        "placeholder": "输入ICAO",
        "controller": local_1_0.searchController,
        "value": local_1_0.airportIcao
      });
      Search.layoutWeight(1);
      Search.onEditChange(function (p0) {
        let local_2_0 = p0;
        local_1_0.getUIContext().animateTo({
          "duration": 500,
          "curve": Curve.Ease
        }, function () {
          local_1_0.is_edit = local_2_0;
        });
      });
      Search.onChange(function (p0) {
        local_1_0.airportIcao = p0.toUpperCase();
      });
      Search.onSubmit(function () {
        if (local_1_0.airportIcao.length === 4) {
          local_1_0.saveToHistory(local_1_0.airportIcao);
          local_1_0.fetchWeatherData(local_1_0.airportIcao);
          return;
        }
        local_1_0.resultText = "请输入有效的4位ICAO代码";
        return;
      });
      Search.height(40);
      Search.backgroundColor("#333333");
      Search.borderRadius(8);
      Search.placeholderColor("#888888");
      Search.fontColor("#ffffff");
      v3 = new hdsEffect.HdsEffectBuilder();
      Search.visualEffect(v3.shaderEffect({
        "effectType": hdsEffect.EffectType.DUAL_EDGE_FLOW_LIGHT,
        "animation": {
          "duration": 4000,
          "iterations": -1,
          "autoPlay": true,
          "onFinish": function () {
            console.info("Succeeded in finishing dual edge flow light animation");
          }
        },
        "controller": local_1_0.flowLightController,
        "params": {
          "firstEdgeFlowLight": {
            "startPos": 0,
            "endPos": 1,
            "color": "#1AD0F1"
          },
          "secondEdgeFlowLight": {
            "startPos": 0.5,
            "endPos": 1.5,
            "color": "#FFA4E5"
          }
        }
      }).buildEffect());
    }, Search);
    Search.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (!local_1_0.is_edit) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Button.createWithLabel(local_1_0.favoritesList.includes(local_1_0.airportIcao) ? "󰀉" : "󰁎");
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.EaseInOut
            });
            Button.fontSize(16);
            Button.fontColor("#ffffff");
            Button.backgroundColor(local_1_0.favoritesList.includes(local_1_0.airportIcao) ? "#FFD700" : "#66b2ff");
            Button.borderRadius(16);
            Button.width(60);
            Button.height(40);
            v2 = TransitionEffect.OPACITY.animation({
              "duration": 500,
              "curve": Curve.Ease
            }).combine(TransitionEffect.move(TransitionEdge.END));
            Button.transition(v2);
            Button.onClick(function () {
              if (local_1_0.airportIcao && local_1_0.airportIcao.length === 4) {
                local_1_0.toggleFavorite(local_1_0.airportIcao);
                local_1_0.favoriteButtonTargetIntensity = 25;
                setTimeout(function () {
                  local_1_0.favoriteButtonTargetIntensity = 0;
                }, 500);
              } else {
                promptAction.showToast({
                  "message": "请输入有效的ICAO代码",
                  "duration": 2000
                });
              }
            });
            Button.onTouch(function (p0) {
              if (p0.type === TouchType.Down) {
                local_1_0.favoriteButtonTargetIntensity = 15;
              } else if (p0.type === TouchType.Up) {
                local_1_0.favoriteButtonTargetIntensity = 0;
              }
            });
            Button.scale({
              "x": 1,
              "y": 1
            });
            globalThis.Context.animation(null);
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": local_1_0.favoriteButtonIlluminatedType,
              "options": {
                "color": Color.Yellow,
                "intensity": local_1_0.favoriteButtonLightIntensity,
                "height": 100
              }
            }).buildEffect();
            Button.visualEffect(v2);
          }, Button);
          Button.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 = 1;
      Column.create();
      globalThis.Context.animation({
        "duration": 300,
        "curve": Curve.FastOutSlowIn
      });
      if (!local_1_0.showHistory) {
        v0 = 0;
      } else if (local_1_0.historyList.length <= 0) {
        v0 = 0;
      }
      Column.opacity(v0);
      Column.height(local_1_0.showHistory ? local_1_0.historyList.length > 0 ? 200 : 0 : 0);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      If.create();
      if (local_1_0.showHistory && (v0 = 0, local_1_0.historyList.length > 0)) {
        local_1_0.ifElseBranchUpdateFunction(v0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.opacity(1);
            Column.height(200);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("历史记录");
            Text.fontSize(16);
            Text.fontColor("#999999");
            Text.width("100%");
            Text.padding({
              "left": 20,
              "top": 10
            });
            Text.textAlign(TextAlign.Start);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            List.create({
              "space": 5
            });
            List.width("90%");
            List.height(150);
            List.margin({
              "top": 10
            });
          }, List);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            ForEach.create();
            local_1_0.forEachUpdateFunction(p0, local_1_0.historyList, function (p0, p1) {
              let local_2_0, local_2_1;
              let local_2_2 = p0;
              local_2_1 = function (p0, p1) {
                ViewStackProcessor.StartGetAccessRecordingFor(p0);
                ListItem.create(local_2_0, true);
                if (!p1) {
                  ListItem.pop();
                }
                ViewStackProcessor.StopGetAccessRecording();
              };
              local_2_0 = function (p0, p1) {
                local_2_1(p0, p1);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v2 /*hdsEffect*/;
                  Row.create();
                  globalThis.Context.animation({
                    "duration": 200,
                    "curve": Curve.EaseInOut
                  });
                  Row.width("100%");
                  Row.height(45);
                  Row.backgroundColor("#333333");
                  Row.borderRadius(8);
                  Row.scale({
                    "x": 1,
                    "y": 1
                  });
                  globalThis.Context.animation(null);
                  v2 = new hdsEffect.HdsEffectBuilder().pointLight({
                    "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
                    "options": {
                      "intensity": local_1_0.generalLightIntensity
                    }
                  }).buildEffect();
                  Row.visualEffect(v2);
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  let v2 /*hdsEffect*/;
                  Text.create(local_2_2);
                  Text.fontSize(16);
                  Text.fontColor("#cccccc");
                  Text.layoutWeight(1);
                  Text.onClick(function () {
                    local_1_0.airportIcao = local_2_2;
                    local_1_0.fetchWeatherData(local_2_2);
                    local_1_0.showHistory = false;
                  });
                  Text.padding({
                    "left": 15,
                    "right": 15
                  });
                  v2 = new hdsEffect.HdsEffectBuilder().pointLight({
                    "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
                    "options": {
                      "intensity": local_1_0.generalLightIntensity
                    }
                  }).buildEffect();
                  Text.visualEffect(v2);
                }, Text);
                Text.pop();
                Row.pop();
                ListItem.pop();
              };
              local_1_0.observeComponentCreation2(function (p0, p1) {
                ListItem.create(local_2_0, true);
                ListItem.onHover(function (p0) {});
              }, ListItem);
              ListItem.pop();
            }, undefined, true, false);
          }, ForEach);
          ForEach.pop();
          List.pop();
          Column.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Column.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut,
        "delay": 300
      });
      Column.width("100%");
      Column.backgroundColor("#262626");
      Column.borderRadius(15);
      Column.padding({
        "top": 15,
        "bottom": 15
      });
      Column.margin({
        "bottom": 15
      });
      Column.translate({
        "y": local_1_0.sectionTranslateY
      });
      Column.opacity(local_1_0.sectionOpacity);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("快速查询");
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut,
        "delay": 200
      });
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#cccccc");
      Text.width("100%");
      Text.padding({
        "left": 20,
        "bottom": 10
      });
      Text.textAlign(TextAlign.Start);
      Text.translate({
        "y": local_1_0.sectionTranslateY
      });
      Text.opacity(local_1_0.sectionOpacity);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("90%");
      Row.justifyContent(FlexAlign.Center);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("北京");
      globalThis.Context.animation({
        "duration": 200,
        "curve": Curve.EaseInOut
      });
      Button.width(60);
      Button.height(35);
      Button.fontSize(12);
      Button.backgroundColor("#444444");
      Button.fontColor("#ffffff");
      Button.borderRadius(8);
      Button.margin({
        "right": 5
      });
      Button.scale({
        "x": local_1_0.buttonScale,
        "y": local_1_0.buttonScale
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.buttonScale = 0.95;
        } else if (p0.type === TouchType.Up) {
          local_1_0.buttonScale = 1;
        }
      });
      Button.onClick(function () {
        local_1_0.airportIcao = "ZBAA";
        local_1_0.fetchWeatherData("ZBAA");
      });
      globalThis.Context.animation(null);
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "intensity": local_1_0.generalLightIntensity
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("上海");
      globalThis.Context.animation({
        "duration": 200,
        "curve": Curve.EaseInOut
      });
      Button.width(60);
      Button.height(35);
      Button.fontSize(12);
      Button.backgroundColor("#444444");
      Button.fontColor("#ffffff");
      Button.borderRadius(8);
      Button.margin({
        "right": 5
      });
      Button.scale({
        "x": local_1_0.buttonScale,
        "y": local_1_0.buttonScale
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.buttonScale = 0.95;
        } else if (p0.type === TouchType.Up) {
          local_1_0.buttonScale = 1;
        }
      });
      Button.onClick(function () {
        local_1_0.airportIcao = "ZSSS";
        local_1_0.fetchWeatherData("ZSSS");
      });
      globalThis.Context.animation(null);
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "intensity": local_1_0.generalLightIntensity
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("广州");
      globalThis.Context.animation({
        "duration": 200,
        "curve": Curve.EaseInOut
      });
      Button.width(60);
      Button.height(35);
      Button.fontSize(12);
      Button.backgroundColor("#444444");
      Button.fontColor("#ffffff");
      Button.borderRadius(8);
      Button.margin({
        "right": 5
      });
      Button.scale({
        "x": local_1_0.buttonScale,
        "y": local_1_0.buttonScale
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.buttonScale = 0.95;
        } else if (p0.type === TouchType.Up) {
          local_1_0.buttonScale = 1;
        }
      });
      Button.onClick(function () {
        local_1_0.airportIcao = "ZGGG";
        local_1_0.fetchWeatherData("ZGGG");
      });
      globalThis.Context.animation(null);
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "intensity": local_1_0.generalLightIntensity
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("深圳");
      globalThis.Context.animation({
        "duration": 200,
        "curve": Curve.EaseInOut
      });
      Button.width(60);
      Button.height(35);
      Button.fontSize(12);
      Button.backgroundColor("#444444");
      Button.fontColor("#ffffff");
      Button.borderRadius(8);
      Button.scale({
        "x": local_1_0.buttonScale,
        "y": local_1_0.buttonScale
      });
      Button.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          local_1_0.buttonScale = 0.95;
        } else if (p0.type === TouchType.Up) {
          local_1_0.buttonScale = 1;
        }
      });
      Button.onClick(function () {
        local_1_0.airportIcao = "ZGSZ";
        local_1_0.fetchWeatherData("ZGSZ");
      });
      globalThis.Context.animation(null);
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "intensity": local_1_0.generalLightIntensity
        }
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    Row.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut,
        "delay": 500
      });
      Column.width("100%");
      Column.backgroundColor("#262626");
      Column.borderRadius(15);
      Column.padding({
        "top": 15,
        "bottom": 15
      });
      Column.margin({
        "bottom": 15
      });
      Column.translate({
        "y": local_1_0.sectionTranslateY
      });
      Column.opacity(local_1_0.sectionOpacity);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("自动刷新");
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut,
        "delay": 400
      });
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#cccccc");
      Text.width("100%");
      Text.padding({
        "left": 20,
        "bottom": 10
      });
      Text.textAlign(TextAlign.Start);
      Text.translate({
        "y": local_1_0.sectionTranslateY
      });
      Text.opacity(local_1_0.sectionOpacity);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("90%");
      Row.height(50);
      Row.padding(10);
      Row.backgroundColor("#333333");
      Row.borderRadius(10);
      Row.justifyContent(FlexAlign.Start);
      Row.alignItems(VerticalAlign.Center);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.layoutWeight(0);
      Row.width(60);
      Row.height(40);
      Row.padding({
        "right": 10
      });
      Row.alignItems(VerticalAlign.Center);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Toggle.create({
        "type": ToggleType.Switch,
        "isOn": local_1_0.autoRefresh
      });
      Toggle.onChange(function (p0) {
        local_1_0.setAutoRefresh(p0);
      });
      Toggle.width(50);
      Toggle.height(30);
      Toggle.selectedColor("#4CAF50");
      Toggle.switchPointColor("#ffffff");
      Toggle.backgroundColor("#333333");
      Toggle.borderRadius(15);
      Toggle.systemMaterial(new uiMaterial.Material());
    }, Toggle);
    Toggle.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("启用自动刷新");
      Text.fontSize(16);
      Text.fontColor("#cccccc");
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Select.create([{
        "value": "1分钟"
      }, {
        "value": "2分钟"
      }, {
        "value": "5分钟"
      }, {
        "value": "10分钟"
      }, {
        "value": "15分钟"
      }, {
        "value": "30分钟"
      }]);
      Select.value(local_1_0.getIntervalDisplayValue());
      Select.onSelect(function (p0) {
        local_1_0.refreshInterval = [1, 2, 5, 10, 15, 30][p0];
        if (local_1_0.autoRefresh) {
          local_1_0.restartRefreshTimer();
          promptAction.showToast({
            "message": "自动刷新间隔已更改为" + local_1_0.refreshInterval + "分钟",
            "duration": 3000
          });
        }
        local_1_0.savePreferences();
      });
      Select.width(100);
      Select.height(40);
      Select.backgroundColor("#333333");
      Select.fontColor("#ffffff");
      Select.borderRadius(8);
      Select.padding({
        "left": 10,
        "right": 10
      });
      v2 = new hdsEffect.HdsEffectBuilder().pointLight({
        "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
        "options": {
          "intensity": local_1_0.generalLightIntensity
        }
      }).buildEffect();
      Select.visualEffect(v2);
    }, Select);
    Select.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.autoRefresh && local_1_0.airportIcao && local_1_0.airportIcao.length === 4) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Row.create();
            Row.width("90%");
            Row.height(40);
            Row.padding(8);
            Row.backgroundColor("#2a3a4a");
            Row.borderRadius(8);
            Row.margin({
              "top": 10
            });
            Row.alignItems(VerticalAlign.Center);
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "intensity": local_1_0.generalLightIntensity
              }
            }).buildEffect();
            Row.visualEffect(v2);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("✓");
            Text.fontSize(16);
            Text.fontColor("#66b2ff");
            Text.width(20);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("自动刷新已启用，每" + local_1_0.refreshInterval + "分钟刷新一次");
            Text.fontSize(14);
            Text.fontColor("#99ccff");
            Text.layoutWeight(1);
            Text.maxLines(2);
            Text.textOverflow({
              "overflow": TextOverflow.Ellipsis
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.refreshIndicator) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  Row.width(25);
                  Row.height(25);
                  Row.justifyContent(FlexAlign.Center);
                  Row.alignItems(VerticalAlign.Center);
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  LoadingProgress.create();
                  LoadingProgress.width(20);
                  LoadingProgress.height(20);
                  LoadingProgress.color("#66b2ff");
                }, LoadingProgress);
                Row.pop();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("立即刷新");
            Button.width(80);
            Button.height(30);
            Button.fontSize(12);
            Button.backgroundColor("#4CAF50");
            Button.fontColor("#ffffff");
            Button.borderRadius(6);
            Button.onClick(function () {
              if (local_1_0.airportIcao && local_1_0.airportIcao.length === 4) {
                local_1_0.fetchWeatherData(local_1_0.airportIcao, false);
                promptAction.showToast({
                  "message": "正在刷新数据...",
                  "duration": 2000
                });
              } else {
                promptAction.showToast({
                  "message": "请输入有效的ICAO代码",
                  "duration": 2000
                });
              }
            });
            Button.margin({
              "left": 10
            });
          }, Button);
          Button.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.refreshHistory.length > 0) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("最近刷新: " + local_1_0.formatTimeForDisplay(local_1_0.refreshHistory[local_1_0.refreshHistory.length - 1]));
                  Text.fontSize(12);
                  Text.fontColor("#888888");
                  Text.width("90%");
                  Text.padding({
                    "left": 8
                  });
                  Text.margin({
                    "top": 5
                  });
                }, Text);
                Text.pop();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.keyWeatherInfo.airport) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            globalThis.Context.animation({
              "duration": 500,
              "curve": Curve.EaseOut,
              "delay": 700
            });
            Column.width("100%");
            Column.backgroundColor("#262626");
            Column.borderRadius(15);
            Column.padding({
              "top": 15,
              "bottom": 15
            });
            Column.margin({
              "bottom": 15
            });
            Column.translate({
              "y": local_1_0.sectionTranslateY
            });
            Column.opacity(local_1_0.sectionOpacity);
            globalThis.Context.animation(null);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("关键气象信息");
            globalThis.Context.animation({
              "duration": 500,
              "curve": Curve.EaseOut,
              "delay": 600
            });
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor("#66c2c2");
            Text.width("100%");
            Text.padding({
              "left": 20,
              "bottom": 10
            });
            Text.textAlign(TextAlign.Start);
            Text.translate({
              "y": local_1_0.sectionTranslateY
            });
            Text.opacity(local_1_0.sectionOpacity);
            globalThis.Context.animation(null);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.padding({
              "left": 15,
              "right": 15,
              "bottom": 15
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Row.create();
            Row.width("100%");
            Row.padding({
              "left": 20,
              "right": 20,
              "top": 10,
              "bottom": 10
            });
            Row.backgroundColor("#333333");
            Row.borderRadius(10);
            Row.margin({
              "bottom": 5
            });
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "intensity": local_1_0.generalLightIntensity
              }
            }).buildEffect();
            Row.visualEffect(v2);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("机场:");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor("#cccccc");
            Text.width("30%");
            Text.textAlign(TextAlign.Start);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.keyWeatherInfo.airport);
            Text.fontSize(16);
            Text.fontColor("#66b2ff");
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Start);
          }, Text);
          Text.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Row.create();
            Row.width("100%");
            Row.padding({
              "left": 20,
              "right": 20,
              "top": 10,
              "bottom": 10
            });
            Row.backgroundColor("#333333");
            Row.borderRadius(10);
            Row.margin({
              "bottom": 5
            });
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "intensity": local_1_0.generalLightIntensity
              }
            }).buildEffect();
            Row.visualEffect(v2);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("风向风速:");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor("#cccccc");
            Text.width("30%");
            Text.textAlign(TextAlign.Start);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.keyWeatherInfo.wind || "无数据");
            Text.fontSize(16);
            Text.fontColor("#66b2ff");
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Start);
          }, Text);
          Text.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Row.create();
            Row.width("100%");
            Row.padding({
              "left": 20,
              "right": 20,
              "top": 10,
              "bottom": 10
            });
            Row.backgroundColor("#333333");
            Row.borderRadius(10);
            Row.margin({
              "bottom": 5
            });
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "intensity": local_1_0.generalLightIntensity
              }
            }).buildEffect();
            Row.visualEffect(v2);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("能见度:");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor("#cccccc");
            Text.width("30%");
            Text.textAlign(TextAlign.Start);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.keyWeatherInfo.visibility || "无数据");
            Text.fontSize(16);
            Text.fontColor("#66b2ff");
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Start);
          }, Text);
          Text.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Row.create();
            Row.width("100%");
            Row.padding({
              "left": 20,
              "right": 20,
              "top": 10,
              "bottom": 10
            });
            Row.backgroundColor("#333333");
            Row.borderRadius(10);
            Row.margin({
              "bottom": 5
            });
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "intensity": local_1_0.generalLightIntensity
              }
            }).buildEffect();
            Row.visualEffect(v2);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("温度/露点:");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor("#cccccc");
            Text.width("30%");
            Text.textAlign(TextAlign.Start);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 = "" + (local_1_0.keyWeatherInfo.temperature === "" ? "--" : local_1_0.keyWeatherInfo.temperature) + "℃ / ";
            Text.create(v2 + (local_1_0.keyWeatherInfo.dewPoint === "" ? "--" : local_1_0.keyWeatherInfo.dewPoint) + "℃");
            Text.fontSize(16);
            Text.fontColor("#66b2ff");
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Start);
          }, Text);
          Text.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Row.create();
            Row.width("100%");
            Row.padding({
              "left": 20,
              "right": 20,
              "top": 10,
              "bottom": 10
            });
            Row.backgroundColor("#333333");
            Row.borderRadius(10);
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "intensity": local_1_0.generalLightIntensity
              }
            }).buildEffect();
            Row.visualEffect(v2);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("修正海压:");
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor("#cccccc");
            Text.width("30%");
            Text.textAlign(TextAlign.Start);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("" + (local_1_0.keyWeatherInfo.qnh === "" ? "--" : local_1_0.keyWeatherInfo.qnh) + " hPa");
            Text.fontSize(16);
            Text.fontColor("#66b2ff");
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Start);
          }, Text);
          Text.pop();
          Row.pop();
          Column.pop();
          Column.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.atisContent.zh || local_1_0.atisContent.en) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Column.create();
            globalThis.Context.animation({
              "duration": 500,
              "curve": Curve.EaseOut,
              "delay": 900
            });
            Column.width("100%");
            Column.backgroundColor("#262626");
            Column.borderRadius(15);
            Column.padding({
              "top": 15,
              "bottom": 15
            });
            Column.margin({
              "bottom": 15
            });
            Column.translate({
              "y": local_1_0.sectionTranslateY
            });
            Column.opacity(local_1_0.sectionOpacity);
            v2 = new hdsEffect.HdsEffectBuilder().shaderEffect({
              "effectType": hdsEffect.EffectType.DUAL_EDGE_FLOW_LIGHT,
              "animation": {
                "duration": 3000,
                "iterations": -1,
                "autoPlay": true,
                "onFinish": function () {
                  console.info("Succeeded in finishing ATIS card dual edge flow light animation");
                }
              },
              "controller": local_1_0.atisCardFlowLightController,
              "params": {
                "firstEdgeFlowLight": {
                  "startPos": 0,
                  "endPos": 1,
                  "color": "#9B30FF"
                },
                "secondEdgeFlowLight": {
                  "startPos": 0.5,
                  "endPos": 1.5,
                  "color": "#DA70D6"
                }
              }
            }).buildEffect();
            Column.visualEffect(v2);
            globalThis.Context.animation(null);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("ATIS播报");
            globalThis.Context.animation({
              "duration": 500,
              "curve": Curve.EaseOut,
              "delay": 800
            });
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor("#66c2c2");
            Text.width("100%");
            Text.padding({
              "left": 20,
              "bottom": 10
            });
            Text.textAlign(TextAlign.Start);
            Text.translate({
              "y": local_1_0.sectionTranslateY
            });
            Text.opacity(local_1_0.sectionOpacity);
            globalThis.Context.animation(null);
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create({
              "space": 10
            });
            Row.width("90%");
            Row.justifyContent(FlexAlign.Center);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Button.createWithLabel("中文");
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.EaseInOut
            });
            Button.width("30%");
            Button.height(40);
            Button.backgroundColor(local_1_0.currentLanguage === "zh" && local_1_0.isPlaying ? "#ff9966" : "#444444");
            Button.fontColor("#ffffff");
            Button.borderRadius(8);
            Button.scale({
              "x": local_1_0.buttonScale,
              "y": local_1_0.buttonScale
            });
            Button.onTouch(function (p0) {
              if (p0.type === TouchType.Down) {
                local_1_0.buttonScale = 0.95;
              } else if (p0.type === TouchType.Up) {
                local_1_0.buttonScale = 1;
              }
            });
            Button.onClick(function () {
              if (local_1_0.currentLanguage === "zh" && local_1_0.isPlaying) {
                local_1_0.stopTtsPlayback();
              } else {
                local_1_0.playChineseAtis();
              }
            });
            globalThis.Context.animation(null);
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "intensity": local_1_0.generalLightIntensity
              }
            }).buildEffect();
            Button.visualEffect(v2);
          }, Button);
          Button.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Button.createWithLabel("English");
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.EaseInOut
            });
            Button.width("30%");
            Button.height(40);
            Button.backgroundColor(local_1_0.currentLanguage === "en" && local_1_0.isPlaying ? "#ff9966" : "#444444");
            Button.fontColor("#ffffff");
            Button.borderRadius(8);
            Button.scale({
              "x": local_1_0.buttonScale,
              "y": local_1_0.buttonScale
            });
            Button.onTouch(function (p0) {
              if (p0.type === TouchType.Down) {
                local_1_0.buttonScale = 0.95;
              } else if (p0.type === TouchType.Up) {
                local_1_0.buttonScale = 1;
              }
            });
            Button.onClick(function () {
              if (local_1_0.currentLanguage === "en" && local_1_0.isPlaying) {
                local_1_0.stopTtsPlayback();
              } else {
                local_1_0.playEnglishAtis();
              }
            });
            globalThis.Context.animation(null);
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "intensity": local_1_0.generalLightIntensity
              }
            }).buildEffect();
            Button.visualEffect(v2);
          }, Button);
          Button.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v2 /*hdsEffect*/;
            Button.createWithLabel("停止");
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.EaseInOut
            });
            Button.width("30%");
            Button.height(40);
            Button.backgroundColor("#ff6666");
            Button.fontColor("#ffffff");
            Button.borderRadius(8);
            Button.scale({
              "x": local_1_0.buttonScale,
              "y": local_1_0.buttonScale
            });
            Button.onTouch(function (p0) {
              if (p0.type === TouchType.Down) {
                local_1_0.buttonScale = 0.95;
              } else if (p0.type === TouchType.Up) {
                local_1_0.buttonScale = 1;
              }
            });
            Button.onClick(function () {
              local_1_0.stopTtsPlayback();
            });
            globalThis.Context.animation(null);
            v2 = new hdsEffect.HdsEffectBuilder().pointLight({
              "illuminatedType": hdsEffect.PointLightIlluminatedType.BORDER_CONTENT,
              "options": {
                "intensity": local_1_0.generalLightIntensity
              }
            }).buildEffect();
            Button.visualEffect(v2);
          }, Button);
          Button.pop();
          Row.pop();
          Column.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut,
        "delay": 1100
      });
      Column.width("100%");
      Column.backgroundColor("#262626");
      Column.borderRadius(15);
      Column.padding({
        "top": 15,
        "bottom": 15
      });
      Column.translate({
        "y": local_1_0.sectionTranslateY
      });
      Column.opacity(local_1_0.sectionOpacity);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("查询结果");
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseOut,
        "delay": 1000
      });
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#cccccc");
      Text.width("100%");
      Text.padding({
        "left": 20,
        "bottom": 10
      });
      Text.textAlign(TextAlign.Start);
      Text.translate({
        "y": local_1_0.sectionTranslateY
      });
      Text.opacity(local_1_0.sectionOpacity);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isLoading) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.height(150);
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            LoadingProgress.create();
            globalThis.Context.animation({
              "duration": 1000,
              "curve": Curve.Linear,
              "iterations": -1
            });
            LoadingProgress.width(40);
            LoadingProgress.height(40);
            LoadingProgress.color("#66b2ff");
            LoadingProgress.scale({
              "x": local_1_0.isLoading ? 1.1 : 1,
              "y": local_1_0.isLoading ? 1.1 : 1
            });
            globalThis.Context.animation(null);
          }, LoadingProgress);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("正在加载气象数据...");
            Text.fontSize(16);
            Text.fontColor("#bbbbbb");
            Text.margin({
              "top": 10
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
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Scroll.create();
      Scroll.width("100%");
      Scroll.height(300);
      Scroll.backgroundColor("#333333");
      Scroll.borderRadius(10);
      Scroll.margin({
        "bottom": 15
      });
    }, Scroll);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.resultText);
      globalThis.Context.animation({
        "duration": 500,
        "curve": Curve.EaseInOut
      });
      Text.fontSize(14);
      Text.fontColor("#dddddd");
      Text.width("100%");
      Text.padding(20);
      Text.opacity(local_1_0.contentOpacity);
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Scroll.pop();
    Column.pop();
    Column.pop();
    Scroll.pop();
    HdsNavigation.pop();
  }
  fetchWeatherData(p0, p1) {
    let acc;
    let local_1_2 = this;
    let local_1_0 = p0;
    let local_1_1 = p1;
    if (local_1_1 === undefined) {
      local_1_1 = false;
    }
    local_1_2.contentOpacity = 0.3;
    local_1_2.isLoading = true;
    acc = fetchAndParseWeather(local_1_0).then(function (p0) {
      let v0, v1, v2;
      local_1_2.resultText = local_1_2.beautifyOutput(local_1_0, p0);
      local_1_2.extractAtisContent(p0);
      local_1_2.parseKeyWeatherInfo(p0);
      if (local_1_1) {
        v0 = 0;
        v1 = p0.split("\n");
        for (v2 = ""; v0 < v1.length; v0 += 1) {
          if (v1[v0].startsWith(local_1_0)) {
            v2 = v1[v0].trim();
            break;
          }
        }
        if (v2 && v2 !== local_1_2.lastMetar) {
          local_1_2.lastMetar = v2;
          local_1_2.showLocalNotification(local_1_0, v2);
        }
      }
    }).catch(function () {
      local_1_2.resultText = "查询失败，请检查ICAO代码或网络连接";
    });
    acc.finally(function () {
      local_1_2.isLoading = false;
      setTimeout(function () {
        local_1_2.contentOpacity = 1;
      }, 100);
    });
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new WeatherPage(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/WeatherPage",
  "pageFullPath": "entry/src/main/ets/pages/WeatherPage",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
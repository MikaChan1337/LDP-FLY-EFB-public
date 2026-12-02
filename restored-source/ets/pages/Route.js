/*
* class name:L&entry/src/main/ets/pages/Route&;
* Source code created from a .abc file.
*/
import { MapComponent } from "@bundle:com.huawei.hms.mapservice.kit/mapLibrary/ets/MapComponent";
import { hdsEffect } from "@hms:hds.hdsBaseComponent";
import hilog from "@ohos:hilog";
import http from "@ohos:net.http";
import mapCommon from "@bundle:com.huawei.hms.mapservice.kit/mapLibrary/ets/mapCommon";
import pasteboard from "@ohos:pasteboard";
import uiMaterial from "@ohos:arkui.uiMaterial";
import unifiedDataChannel from "@ohos:data.unifiedDataChannel";
import uniformTypeDescriptor from "@ohos:data.uniformTypeDescriptor";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class FullScreenTimeDemo extends ViewPU {
  constructor(p0, p1, p2, p3, p4, p5) {
    let v0;
    if (p3 === undefined) {
      p3 = -1;
    }
    if (p4 === undefined) {
      p4 = undefined;
    }
    v0 = super(p0, p2, p3, p5);
    if (typeof p4 === "function") {
      v0.paramsGenerator_ = p4;
    }
    v0.TAG = "FullScreenTimeDemo";
    v0.mapOptions = undefined;
    v0.callback = undefined;
    v0.mapController = undefined;
    v0.mapEventManager = undefined;
    v0.mapPolyline = undefined;
    v0.markers = [];
    v0.__routeInfo = new ObservedPropertySimplePU("", v0, "routeInfo");
    v0.__distance = new ObservedPropertySimplePU("", v0, "distance");
    v0.__totalTime = new ObservedPropertySimplePU("", v0, "totalTime");
    v0.__dataVersion = new ObservedPropertySimplePU("", v0, "dataVersion");
    v0.__isLoading = new ObservedPropertySimplePU(false, v0, "isLoading");
    v0.__errorMessage = new ObservedPropertySimplePU("", v0, "errorMessage");
    v0.__SIDPrograms = new ObservedPropertyObjectPU({}, v0, "SIDPrograms");
    v0.__STARPrograms = new ObservedPropertyObjectPU({}, v0, "STARPrograms");
    v0.__originAirportName = new ObservedPropertySimplePU("", v0, "originAirportName");
    v0.__destinationAirportName = new ObservedPropertySimplePU("", v0, "destinationAirportName");
    v0.__engineLanguage = new ObservedPropertySimplePU("", v0, "engineLanguage");
    v0.__originICAO = new ObservedPropertySimplePU("", v0, "originICAO");
    v0.__destinationICAO = new ObservedPropertySimplePU("", v0, "destinationICAO");
    v0.__captchaText = new ObservedPropertySimplePU("", v0, "captchaText");
    v0.__userCaptcha = new ObservedPropertySimplePU("", v0, "userCaptcha");
    v0.__showCaptchaError = new ObservedPropertySimplePU(false, v0, "showCaptchaError");
    v0.__originICAOError = new ObservedPropertySimplePU(false, v0, "originICAOError");
    v0.__destinationICAOError = new ObservedPropertySimplePU(false, v0, "destinationICAOError");
    v0.__isSheetShow = new ObservedPropertySimplePU(false, v0, "isSheetShow");
    v0.context = undefined;
    v0.windowClass = undefined;
    v0.settings = new RenderingContextSettings(true);
    v0.canvasContext = new CanvasRenderingContext2D(v0.settings);
    v0.__controller = new ObservedPropertyObjectPU(new hdsEffect.ShaderEffectController(), v0, "controller");
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.TAG !== undefined) {
      this.TAG = p0.TAG;
    }
    if (p0.mapOptions !== undefined) {
      this.mapOptions = p0.mapOptions;
    }
    if (p0.callback !== undefined) {
      this.callback = p0.callback;
    }
    if (p0.mapController !== undefined) {
      this.mapController = p0.mapController;
    }
    if (p0.mapEventManager !== undefined) {
      this.mapEventManager = p0.mapEventManager;
    }
    if (p0.mapPolyline !== undefined) {
      this.mapPolyline = p0.mapPolyline;
    }
    if (p0.markers !== undefined) {
      this.markers = p0.markers;
    }
    if (p0.routeInfo !== undefined) {
      this.routeInfo = p0.routeInfo;
    }
    if (p0.distance !== undefined) {
      this.distance = p0.distance;
    }
    if (p0.totalTime !== undefined) {
      this.totalTime = p0.totalTime;
    }
    if (p0.dataVersion !== undefined) {
      this.dataVersion = p0.dataVersion;
    }
    if (p0.isLoading !== undefined) {
      this.isLoading = p0.isLoading;
    }
    if (p0.errorMessage !== undefined) {
      this.errorMessage = p0.errorMessage;
    }
    if (p0.SIDPrograms !== undefined) {
      this.SIDPrograms = p0.SIDPrograms;
    }
    if (p0.STARPrograms !== undefined) {
      this.STARPrograms = p0.STARPrograms;
    }
    if (p0.originAirportName !== undefined) {
      this.originAirportName = p0.originAirportName;
    }
    if (p0.destinationAirportName !== undefined) {
      this.destinationAirportName = p0.destinationAirportName;
    }
    if (p0.engineLanguage !== undefined) {
      this.engineLanguage = p0.engineLanguage;
    }
    if (p0.originICAO !== undefined) {
      this.originICAO = p0.originICAO;
    }
    if (p0.destinationICAO !== undefined) {
      this.destinationICAO = p0.destinationICAO;
    }
    if (p0.captchaText !== undefined) {
      this.captchaText = p0.captchaText;
    }
    if (p0.userCaptcha !== undefined) {
      this.userCaptcha = p0.userCaptcha;
    }
    if (p0.showCaptchaError !== undefined) {
      this.showCaptchaError = p0.showCaptchaError;
    }
    if (p0.originICAOError !== undefined) {
      this.originICAOError = p0.originICAOError;
    }
    if (p0.destinationICAOError !== undefined) {
      this.destinationICAOError = p0.destinationICAOError;
    }
    if (p0.isSheetShow !== undefined) {
      this.isSheetShow = p0.isSheetShow;
    }
    if (p0.context !== undefined) {
      this.context = p0.context;
    }
    if (p0.windowClass !== undefined) {
      this.windowClass = p0.windowClass;
    }
    if (p0.settings !== undefined) {
      this.settings = p0.settings;
    }
    if (p0.canvasContext !== undefined) {
      this.canvasContext = p0.canvasContext;
    }
    if (p0.controller !== undefined) {
      this.controller = p0.controller;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__routeInfo.purgeDependencyOnElmtId(p0);
    this.__distance.purgeDependencyOnElmtId(p0);
    this.__totalTime.purgeDependencyOnElmtId(p0);
    this.__dataVersion.purgeDependencyOnElmtId(p0);
    this.__isLoading.purgeDependencyOnElmtId(p0);
    this.__errorMessage.purgeDependencyOnElmtId(p0);
    this.__SIDPrograms.purgeDependencyOnElmtId(p0);
    this.__STARPrograms.purgeDependencyOnElmtId(p0);
    this.__originAirportName.purgeDependencyOnElmtId(p0);
    this.__destinationAirportName.purgeDependencyOnElmtId(p0);
    this.__engineLanguage.purgeDependencyOnElmtId(p0);
    this.__originICAO.purgeDependencyOnElmtId(p0);
    this.__destinationICAO.purgeDependencyOnElmtId(p0);
    this.__captchaText.purgeDependencyOnElmtId(p0);
    this.__userCaptcha.purgeDependencyOnElmtId(p0);
    this.__showCaptchaError.purgeDependencyOnElmtId(p0);
    this.__originICAOError.purgeDependencyOnElmtId(p0);
    this.__destinationICAOError.purgeDependencyOnElmtId(p0);
    this.__isSheetShow.purgeDependencyOnElmtId(p0);
    this.__controller.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__routeInfo.aboutToBeDeleted();
    this.__distance.aboutToBeDeleted();
    this.__totalTime.aboutToBeDeleted();
    this.__dataVersion.aboutToBeDeleted();
    this.__isLoading.aboutToBeDeleted();
    this.__errorMessage.aboutToBeDeleted();
    this.__SIDPrograms.aboutToBeDeleted();
    this.__STARPrograms.aboutToBeDeleted();
    this.__originAirportName.aboutToBeDeleted();
    this.__destinationAirportName.aboutToBeDeleted();
    this.__engineLanguage.aboutToBeDeleted();
    this.__originICAO.aboutToBeDeleted();
    this.__destinationICAO.aboutToBeDeleted();
    this.__captchaText.aboutToBeDeleted();
    this.__userCaptcha.aboutToBeDeleted();
    this.__showCaptchaError.aboutToBeDeleted();
    this.__originICAOError.aboutToBeDeleted();
    this.__destinationICAOError.aboutToBeDeleted();
    this.__isSheetShow.aboutToBeDeleted();
    this.__controller.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get routeInfo() {
    return this.__routeInfo.get();
  }
  set routeInfo(p0) {
    this.__routeInfo.set(p0);
  }
  get distance() {
    return this.__distance.get();
  }
  set distance(p0) {
    this.__distance.set(p0);
  }
  get totalTime() {
    return this.__totalTime.get();
  }
  set totalTime(p0) {
    this.__totalTime.set(p0);
  }
  get dataVersion() {
    return this.__dataVersion.get();
  }
  set dataVersion(p0) {
    this.__dataVersion.set(p0);
  }
  get isLoading() {
    return this.__isLoading.get();
  }
  set isLoading(p0) {
    this.__isLoading.set(p0);
  }
  get errorMessage() {
    return this.__errorMessage.get();
  }
  set errorMessage(p0) {
    this.__errorMessage.set(p0);
  }
  get SIDPrograms() {
    return this.__SIDPrograms.get();
  }
  set SIDPrograms(p0) {
    this.__SIDPrograms.set(p0);
  }
  get STARPrograms() {
    return this.__STARPrograms.get();
  }
  set STARPrograms(p0) {
    this.__STARPrograms.set(p0);
  }
  get originAirportName() {
    return this.__originAirportName.get();
  }
  set originAirportName(p0) {
    this.__originAirportName.set(p0);
  }
  get destinationAirportName() {
    return this.__destinationAirportName.get();
  }
  set destinationAirportName(p0) {
    this.__destinationAirportName.set(p0);
  }
  get engineLanguage() {
    return this.__engineLanguage.get();
  }
  set engineLanguage(p0) {
    this.__engineLanguage.set(p0);
  }
  get originICAO() {
    return this.__originICAO.get();
  }
  set originICAO(p0) {
    this.__originICAO.set(p0);
  }
  get destinationICAO() {
    return this.__destinationICAO.get();
  }
  set destinationICAO(p0) {
    this.__destinationICAO.set(p0);
  }
  get captchaText() {
    return this.__captchaText.get();
  }
  set captchaText(p0) {
    this.__captchaText.set(p0);
  }
  get userCaptcha() {
    return this.__userCaptcha.get();
  }
  set userCaptcha(p0) {
    this.__userCaptcha.set(p0);
  }
  get showCaptchaError() {
    return this.__showCaptchaError.get();
  }
  set showCaptchaError(p0) {
    this.__showCaptchaError.set(p0);
  }
  get originICAOError() {
    return this.__originICAOError.get();
  }
  set originICAOError(p0) {
    this.__originICAOError.set(p0);
  }
  get destinationICAOError() {
    return this.__destinationICAOError.get();
  }
  set destinationICAOError(p0) {
    this.__destinationICAOError.set(p0);
  }
  get isSheetShow() {
    return this.__isSheetShow.get();
  }
  set isSheetShow(p0) {
    this.__isSheetShow.set(p0);
  }
  get controller() {
    return this.__controller.get();
  }
  set controller(p0) {
    this.__controller.set(p0);
  }
  static getEntryName() {
    return "FullScreenTimeDemo";
  }
  generateCaptcha() {
    this.captchaText = Math.floor(1000 + Math.random() * 9000).toString();
    this.showCaptchaError = false;
    this.drawCaptcha();
  }
  drawCaptcha() {
    let v4 = 0;
    this.canvasContext.clearRect(0, 0, 80, 40);
    this.canvasContext.fillStyle = "#F0F0F0";
    for (this.canvasContext.fillRect(0, 0, 80, 40); v4 < 5; v4 += 1) {
      this.canvasContext.beginPath();
      this.canvasContext.strokeStyle = "rgb(" + Math.random() * 255 + "," + Math.random() * 255 + "," + Math.random() * 255 + ")";
      this.canvasContext.moveTo(Math.random() * 80, Math.random() * 40);
      this.canvasContext.lineTo(Math.random() * 80, Math.random() * 40);
      this.canvasContext.stroke();
    }
    this.canvasContext.font = "24px sans-serif";
    this.canvasContext.fillStyle = "#000";
    this.canvasContext.textAlign = "center";
    this.canvasContext.textBaseline = "middle";
    this.canvasContext.fillText(this.captchaText, 40, 20);
  }
  validateCaptcha() {
    this.showCaptchaError = this.userCaptcha !== this.captchaText;
    return this.userCaptcha === this.captchaText;
  }
  validateICAO(p0) {
    return new RegExp("^[A-Z]{4}$").test(p0);
  }
  handleICAOInput(p0, p1) {
    let v0 = p0.toUpperCase();
    let v1 = this.validateICAO(v0);
    if (p1) {
      this.originICAO = v0;
      this.originICAOError = !v1;
    } else {
      this.destinationICAO = v0;
      this.destinationICAOError = !v1;
    }
  }
  aboutToAppear() {
    let local_1_0 = this;
    local_1_0.generateCaptcha();
    local_1_0.context = getContext(local_1_0);
    if (local_1_0.context) {
      local_1_0.windowClass = local_1_0.context.windowStage.getMainWindowSync();
    }
    if (local_1_0.windowClass) {
      local_1_0.windowClass.setWindowLayoutFullScreen(true);
    }
    local_1_0.mapOptions = {
      "position": {
        "target": {
          "latitude": 39.9,
          "longitude": 116.4
        },
        "zoom": 2
      },
      "sphereEnabled": true
    };
    local_1_0.callback = async function (p0, p1) {
      if (!p0) {
        local_1_0.mapController = p1;
        local_1_0.mapEventManager = local_1_0.mapController.getEventManager();
        local_1_0.mapEventManager.on("mapLoad", function () {
          console.info(local_1_0.TAG, "on-mapLoad");
        });
      } else {
        console.error("Failed to initialize the map, code is：" + p0.code + ", message is " + p0.message + "");
      }
      return undefined;
    };
  }
  onPageShow() {
    if (this.mapController) {
      this.mapController.show();
    }
    this.onShown();
  }
  onPageHide() {
    if (this.mapController) {
      this.mapController.hide();
    }
    this.onHidden();
  }
  onShown() {
    if (this.windowClass) {
      this.windowClass.setWindowLayoutFullScreen(true);
    }
  }
  onHidden() {
    if (this.windowClass) {
      this.windowClass.setWindowLayoutFullScreen(false);
    }
  }
  async requestRoute() {
    let v0, v8;
    if (!this.validateCaptcha()) {
      this.errorMessage = "验证码错误，请重新输入";
      return undefined;
    }
    if (this.originICAO === this.destinationICAO) {
      this.errorMessage = "本场飞行请直接使用LOCAL";
      this.generateCaptcha();
      this.userCaptcha = "";
      return undefined;
    }
    if (this.originICAO) {
      if (!this.destinationICAO) {
        this.errorMessage = "请输入起始和目标机场ICAO代码";
        return undefined;
      }
      if (this.validateICAO(this.originICAO)) {
        if (!this.validateICAO(this.destinationICAO)) {
          this.errorMessage = "ICAO代码必须是四个大写字母";
          return undefined;
        }
        this.clearPreviousResults();
        this.isLoading = true;
        this.errorMessage = "";
        try {
          v0 = await http.createHttp().request("https://system.ldpfly.cn/hmos/route/route.php?orig=" + this.originICAO + "&dest=" + this.destinationICAO + "", {
            "method": http.RequestMethod.GET,
            "header": {
              "Content-Type": "application/json"
            }
          });
          if (!v0.result || (v8 = typeof v0.result, typeof v0.result !== "string")) {
            this.errorMessage = "响应体为空或类型不正确";
            this.isLoading = false;
            this.generateCaptcha();
            this.userCaptcha = "";
            return undefined;
          }
          try {
            v8 = JSON.parse(v0.result);
          } catch (catchAcc) {
            this.errorMessage = "JSON 解析失败";
            console.error("原始响应:", v0.result);
            this.isLoading = false;
            this.generateCaptcha();
            this.userCaptcha = "";
            return undefined;
          }
          if (v8.error !== undefined) {
            this.errorMessage = "" + v8.error + "";
            if (v8.details) {
              this.errorMessage = this.errorMessage + ("\n详细信息: " + v8.details + "");
            }
            this.isLoading = false;
            this.generateCaptcha();
            this.userCaptcha = "";
            return undefined;
          }
          this.routeInfo = v8.route || "无结果";
          this.distance = v8.distance || "0.00 nm / 0.00 km";
          this.totalTime = v8.total_time || "0.00";
          this.dataVersion = v8.data_version || "未知";
          this.SIDPrograms = v8.SID || {};
          this.STARPrograms = v8.STAR || {};
          if (v8.airportName && v8.airportName.length >= 2) {
            this.originAirportName = v8.airportName[0];
            this.destinationAirportName = v8.airportName[1];
          }
          if (v8.engine) {
            this.engineLanguage = v8.engine;
          }
          if (v8.nodeinformation) {
            await this.drawRoute(v8.nodeinformation);
          }
        } catch (catchAcc) {
          this.errorMessage = "网络请求失败: " + catchAcc + "";
        } finally {
          this.isLoading = false;
          this.generateCaptcha();
          this.userCaptcha = "";
        }
      } else {
        this.errorMessage = "ICAO代码必须是四个大写字母";
        return undefined;
      }
    } else {
      this.errorMessage = "请输入起始和目标机场ICAO代码";
      return undefined;
    }
  }
  clearPreviousResults() {
    this.routeInfo = "";
    this.distance = "";
    this.totalTime = "";
    this.dataVersion = "";
    this.originAirportName = "";
    this.destinationAirportName = "";
    this.engineLanguage = "";
    this.errorMessage = "";
    this.SIDPrograms = {};
    this.STARPrograms = {};
    this.clearPreviousRoute();
    this.generateCaptcha();
    this.userCaptcha = "";
  }
  async drawRoute(p0) {
    let v6, v7, v8, v9, v14, v15, v17, v18, acc;
    let thisArg = this;
    let v3 = 2;
    if (!thisArg.mapController || p0.length < 2) {
      console.warn("地图未初始化或节点数量不足");
      return undefined;
    }
    await thisArg.clearPreviousRoute();
    acc = {
      "points": p0.map(function (p0) {
        return {
          "latitude": p0[1],
          "longitude": p0[2]
        };
      }),
      "clickable": true,
      "startCap": mapCommon.CapStyle.BUTT,
      "endCap": mapCommon.CapStyle.BUTT,
      "geodesic": false,
      "jointType": mapCommon.JointType.BEVEL,
      "visible": true,
      "width": 10,
      "zIndex": 10,
      "gradient": false
    };
    try {
      thisArg.mapPolyline = await thisArg.mapController.addPolyline(acc);
    } catch (catchAcc) {
      console.error("Failed to create the mapPolyline, code is：" + catchAcc.code + ", message is " + catchAcc.message + "");
    }
    v6 = p0[Symbol.iterator]();
    v7 = v6.next;
    v8 = false;
    while (true) {
      v9 = v7.call(v6);
      if (v9.done) break;
      v9 = v9.value;
      v14 = v9[0];
      v15 = v9[1];
      v9 = v9[v3];
      acc = {
        "position": null,
        "rotation": 0,
        "visible": true,
        "zIndex": 0,
        "alpha": 1,
        "anchorU": 0.5,
        "anchorV": 1,
        "clickable": true,
        "draggable": false,
        "flat": false,
        "annotations": null
      };
      v17 = {
        "latitude": v15,
        "longitude": v9
      };
      acc.position = v17;
      v9 = [];
      v15 = {
        "content": v14,
        "fontStyle": 1,
        "strokeWidth": 3,
        "fontSize": 15
      };
      v9[0] = v15;
      acc.annotations = v9;
      try {
        v9 = thisArg;
        v15 = v8;
        v17 = v7;
        v18 = v6;
        thisArg.markers.push(await thisArg.mapController.addMarker(acc));
      } catch (catchAcc) {
        console.error("Failed to create the marker, code is：" + catchAcc.code + ", message is " + catchAcc.message + "");
        thisArg = v9;
        v8 = v15;
        v7 = v17;
        v6 = v18;
      }
    }
    return undefined;
  }
  async clearPreviousRoute() {
    let v6;
    if (!this.mapController) {
      return undefined;
    }
    if (this.mapPolyline) {
      try {
        this.mapPolyline.remove();
      } catch (catchAcc) {
        console.error("Failed to remove polyline, code is：" + catchAcc.code + ", message is " + catchAcc.message + "");
      }
      this.mapPolyline = undefined;
    }
    for (v6 of this.markers) {
      try {
        v6.remove();
      } catch (catchAcc) {
        console.error("Failed to remove marker, code is：" + catchAcc.code + ", message is " + catchAcc.message + "");
      }
    }
    this.markers = [];
    return undefined;
  }
  getSortedSIDPrograms() {
    let v0, v1 /*recommendedKey*/;
    let local_1_0;
    v0 = Object.keys(this.SIDPrograms);
    local_1_0 = this.getRecommendedSIDKey();
    if (local_1_0 && v0.includes(local_1_0)) {
      v0 = v0.filter(function (p0) {
        return p0 !== local_1_0;
      });
      v1 = [local_1_0];
      v1.splice(1, 0, ...v0);
      return v1;
    }
    return v0;
  }
  getSortedSTARPrograms() {
    let v0, v1 /*recommendedKey*/;
    let local_1_0;
    v0 = Object.keys(this.STARPrograms);
    local_1_0 = this.getRecommendedSTARKey();
    if (local_1_0 && v0.includes(local_1_0)) {
      v0 = v0.filter(function (p0) {
        return p0 !== local_1_0;
      });
      v1 = [local_1_0];
      v1.splice(1, 0, ...v0);
      return v1;
    }
    return v0;
  }
  getRecommendedSIDKey() {
    let v3;
    let v0 = 0;
    let v2 = this.routeInfo.split(" ");
    for (v3 = -1; v0 < v2.length; v0 += 1) {
      if (v2[v0] === "SID") {
        return v0 !== -1 && (v3 = v0 + 1, v0 + 1 < v2.length) ? v2[v0 + 1] : null;
      }
    }
    return v3 !== -1 && v3 + 1 < v2.length ? v2[v3 + 1] : null;
  }
  getRecommendedSTARKey() {
    let v4;
    let v2 = this.routeInfo.split(" ");
    let v3 = -1;
    for (v4 = 0; v4 < v2.length; v4 += 1) {
      if (v2[v4] === "STAR") {
        v3 = v4;
        break;
      }
    }
    return v3 !== -1 && v3 - 1 >= 0 ? v2[v3 - 1] : null;
  }
  isRecommendedSID(p0) {
    return p0 === this.getRecommendedSIDKey();
  }
  isRecommendedSTAR(p0) {
    return p0 === this.getRecommendedSTARKey();
  }
  async copyRouteToClipboard(p0) {
    let v5 /*hilog*/, v6 /*unifiedDataChannel*/;
    try {
      v5 = new unifiedDataChannel.UnifiedRecord(uniformTypeDescriptor.UniformDataType.PLAIN_TEXT, {
        "uniformDataType": uniformTypeDescriptor.UniformDataType.PLAIN_TEXT,
        "textContent": p0,
        "abstract": "Route Information"
      });
      v6 = new unifiedDataChannel.UnifiedData();
      v6.addRecord(v5);
      await pasteboard.getSystemPasteboard().setUnifiedData(v6);
      hilog.info(65280, this.TAG, "Succeeded in copying route to clipboard.");
    } catch (catchAcc) {
      hilog.error(65280, this.TAG, "Failed to copy route to clipboard. Cause: " + catchAcc.message);
    }
    return undefined;
  }
  sheetBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.padding(25);
      Column.width("100%");
      Column.backgroundColor({
        "id": 16777258,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("查询航路");
      Text.fontSize(24);
      Text.fontWeight(FontWeight.Bold);
      Text.margin({
        "bottom": 20
      });
      Text.fontColor({
        "id": 16777270,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.margin({
        "bottom": 5
      });
      Row.width("100%");
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("起飞机场ICAO:");
      Text.fontSize(16);
      Text.margin({
        "right": 10
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": "例如: ZGGG"
      });
      TextInput.onChange(function (p0) {
        local_1_0.handleICAOInput(p0, true);
      });
      TextInput.width("60%");
    }, TextInput);
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.originICAOError) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("请输入四个大写字母");
            Text.fontSize(12);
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
      Row.create();
      Row.margin({
        "bottom": 5
      });
      Row.width("100%");
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("到达机场ICAO:");
      Text.fontSize(16);
      Text.margin({
        "right": 10
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": "例如: ZBAD"
      });
      TextInput.onChange(function (p0) {
        local_1_0.handleICAOInput(p0, false);
      });
      TextInput.width("60%");
    }, TextInput);
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.destinationICAOError) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("请输入四个大写字母");
            Text.fontSize(12);
            Text.fontColor({
              "id": 16777272,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.margin({
              "bottom": 15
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
      Column.create();
      Column.margin({
        "bottom": 15
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("验证码:");
      Text.fontSize(16);
      Text.margin({
        "right": 10
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": "输入验证码"
      });
      TextInput.onChange(function (p0) {
        local_1_0.userCaptcha = p0;
      });
      TextInput.width("40%");
    }, TextInput);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Canvas.create(local_1_0.canvasContext);
      Canvas.width(80);
      Canvas.height(40);
      Canvas.backgroundColor("#FFF");
      Canvas.onClick(function () {
        local_1_0.generateCaptcha();
      });
      Canvas.onReady(function () {
        local_1_0.drawCaptcha();
      });
    }, Canvas);
    Canvas.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.showCaptchaError) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("验证码错误！");
            Text.fontSize(12);
            Text.fontColor({
              "id": 16777272,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.margin({
              "top": 4
            });
          }, Text);
          Text.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isLoading) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            LoadingProgress.create();
            LoadingProgress.color({
              "id": 16777270,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            LoadingProgress.height(60);
            LoadingProgress.width(60);
          }, LoadingProgress);
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("查询");
            Button.onClick(function () {
              local_1_0.requestRoute();
            });
            Button.width("80%");
            Button.backgroundColor({
              "id": 16777270,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.fontColor({
              "id": 16777265,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Button);
          Button.pop();
        });
      }
    }, If);
    If.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.routeInfo) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.padding(15);
            Column.backgroundColor({
              "id": 16777258,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Column.borderRadius(10);
            Column.margin({
              "top": 20
            });
            Column.width("100%");
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("航路: " + local_1_0.routeInfo + "");
            Text.fontSize(14);
            Text.margin({
              "top": 10
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("距离: " + local_1_0.distance + "");
            Text.fontSize(14);
            Text.margin({
              "top": 5
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("耗时: " + local_1_0.totalTime + "秒");
            Text.fontSize(14);
            Text.margin({
              "top": 5
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("数据版本: " + local_1_0.dataVersion + "");
            Text.fontSize(14);
            Text.margin({
              "top": 5
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("起飞机场: " + local_1_0.originAirportName + "");
            Text.fontSize(14);
            Text.margin({
              "top": 5
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("到达机场: " + local_1_0.destinationAirportName + "");
            Text.fontSize(14);
            Text.margin({
              "top": 5
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.engineLanguage === "cangjie") {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("由仓颉编程语言运行");
                  Text.fontSize(14);
                  Text.fontColor({
                    "id": 16777270,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.fontWeight(FontWeight.Bold);
                  Text.margin({
                    "top": 1
                  });
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("Powered by Cangjie");
                  Text.fontSize(14);
                  Text.fontColor({
                    "id": 16777270,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.fontWeight(FontWeight.Bold);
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
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("复制航路");
            Button.onClick(function () {
              local_1_0.copyRouteToClipboard(local_1_0.routeInfo);
            });
            Button.width("80%");
            Button.backgroundColor({
              "id": 16777271,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.fontColor({
              "id": 16777265,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.margin({
              "top": 10
            });
          }, Button);
          Button.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v0;
            ForEach.create();
            v0 = function (p0) {
              let local_2_0 = p0;
              local_1_0.observeComponentCreation2(function (p0, p1) {
                If.create();
                if (local_1_0.isRecommendedSID(local_2_0)) {
                  local_1_0.ifElseBranchUpdateFunction(0, function () {
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Column.create();
                    }, Column);
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Text.create("推荐的离场点：" + local_2_0 + "");
                      Text.fontSize(14);
                      Text.fontWeight(FontWeight.Bold);
                      Text.margin({
                        "top": 10
                      });
                      Text.fontColor({
                        "id": 16777271,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                    }, Text);
                    Text.pop();
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      ForEach.create();
                      local_1_0.forEachUpdateFunction(p0, local_1_0.SIDPrograms[local_2_0], function (p0) {
                        let local_3_0 = p0;
                        local_1_0.observeComponentCreation2(function (p0, p1) {
                          Text.create("" + local_3_0[0] + " (跑道: " + local_3_0[1] + ")");
                          Text.fontSize(12);
                          Text.margin({
                            "top": 5
                          });
                          Text.fontColor({
                            "id": 16777271,
                            "type": 10001,
                            "params": [],
                            "bundleName": "com.example.ldpflyefb",
                            "moduleName": "entry"
                          });
                        }, Text);
                        Text.pop();
                      });
                    }, ForEach);
                    ForEach.pop();
                    Column.pop();
                  });
                } else {
                  local_1_0.ifElseBranchUpdateFunction(1, function () {});
                }
              }, If);
              If.pop();
            };
            local_1_0.forEachUpdateFunction(p0, local_1_0.getSortedSIDPrograms(), v0);
          }, ForEach);
          ForEach.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v0;
            ForEach.create();
            v0 = function (p0) {
              let local_2_0 = p0;
              local_1_0.observeComponentCreation2(function (p0, p1) {
                If.create();
                if (local_1_0.isRecommendedSTAR(local_2_0)) {
                  local_1_0.ifElseBranchUpdateFunction(0, function () {
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Column.create();
                    }, Column);
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Text.create("推荐的进场点：" + local_2_0 + "");
                      Text.fontSize(14);
                      Text.fontWeight(FontWeight.Bold);
                      Text.margin({
                        "top": 10
                      });
                      Text.fontColor({
                        "id": 16777271,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                    }, Text);
                    Text.pop();
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      ForEach.create();
                      local_1_0.forEachUpdateFunction(p0, local_1_0.STARPrograms[local_2_0], function (p0) {
                        let local_3_0 = p0;
                        local_1_0.observeComponentCreation2(function (p0, p1) {
                          Text.create("" + local_3_0[0] + " (跑道: " + local_3_0[1] + ")");
                          Text.fontSize(12);
                          Text.margin({
                            "top": 5
                          });
                          Text.fontColor({
                            "id": 16777271,
                            "type": 10001,
                            "params": [],
                            "bundleName": "com.example.ldpflyefb",
                            "moduleName": "entry"
                          });
                        }, Text);
                        Text.pop();
                      });
                    }, ForEach);
                    ForEach.pop();
                    Column.pop();
                  });
                } else {
                  local_1_0.ifElseBranchUpdateFunction(1, function () {});
                }
              }, If);
              If.pop();
            };
            local_1_0.forEachUpdateFunction(p0, local_1_0.getSortedSTARPrograms(), v0);
          }, ForEach);
          ForEach.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v0;
            ForEach.create();
            v0 = function (p0) {
              let local_2_0 = p0;
              local_1_0.observeComponentCreation2(function (p0, p1) {
                If.create();
                if (!local_1_0.isRecommendedSID(local_2_0)) {
                  local_1_0.ifElseBranchUpdateFunction(0, function () {
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Column.create();
                    }, Column);
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Text.create("离场点SID: " + local_2_0 + "");
                      Text.fontSize(14);
                      Text.fontWeight(FontWeight.Bold);
                      Text.margin({
                        "top": 10
                      });
                      Text.fontColor({
                        "id": 16777265,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                    }, Text);
                    Text.pop();
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      ForEach.create();
                      local_1_0.forEachUpdateFunction(p0, local_1_0.SIDPrograms[local_2_0], function (p0) {
                        let local_3_0 = p0;
                        local_1_0.observeComponentCreation2(function (p0, p1) {
                          Text.create("" + local_3_0[0] + " (跑道: " + local_3_0[1] + ")");
                          Text.fontSize(12);
                          Text.margin({
                            "top": 5
                          });
                          Text.fontColor({
                            "id": 16777265,
                            "type": 10001,
                            "params": [],
                            "bundleName": "com.example.ldpflyefb",
                            "moduleName": "entry"
                          });
                        }, Text);
                        Text.pop();
                      });
                    }, ForEach);
                    ForEach.pop();
                    Column.pop();
                  });
                } else {
                  local_1_0.ifElseBranchUpdateFunction(1, function () {});
                }
              }, If);
              If.pop();
            };
            local_1_0.forEachUpdateFunction(p0, local_1_0.getSortedSIDPrograms(), v0);
          }, ForEach);
          ForEach.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            let v0;
            ForEach.create();
            v0 = function (p0) {
              let local_2_0 = p0;
              local_1_0.observeComponentCreation2(function (p0, p1) {
                If.create();
                if (!local_1_0.isRecommendedSTAR(local_2_0)) {
                  local_1_0.ifElseBranchUpdateFunction(0, function () {
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Column.create();
                    }, Column);
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      Text.create("进场点STAR: " + local_2_0 + "");
                      Text.fontSize(14);
                      Text.fontWeight(FontWeight.Bold);
                      Text.margin({
                        "top": 10
                      });
                      Text.fontColor({
                        "id": 16777265,
                        "type": 10001,
                        "params": [],
                        "bundleName": "com.example.ldpflyefb",
                        "moduleName": "entry"
                      });
                    }, Text);
                    Text.pop();
                    local_1_0.observeComponentCreation2(function (p0, p1) {
                      ForEach.create();
                      local_1_0.forEachUpdateFunction(p0, local_1_0.STARPrograms[local_2_0], function (p0) {
                        let local_3_0 = p0;
                        local_1_0.observeComponentCreation2(function (p0, p1) {
                          Text.create("" + local_3_0[0] + " (跑道: " + local_3_0[1] + ")");
                          Text.fontSize(12);
                          Text.margin({
                            "top": 5
                          });
                          Text.fontColor({
                            "id": 16777265,
                            "type": 10001,
                            "params": [],
                            "bundleName": "com.example.ldpflyefb",
                            "moduleName": "entry"
                          });
                        }, Text);
                        Text.pop();
                      });
                    }, ForEach);
                    ForEach.pop();
                    Column.pop();
                  });
                } else {
                  local_1_0.ifElseBranchUpdateFunction(1, function () {});
                }
              }, If);
              If.pop();
            };
            local_1_0.forEachUpdateFunction(p0, local_1_0.getSortedSTARPrograms(), v0);
          }, ForEach);
          ForEach.pop();
          Column.pop();
        });
      } else if (local_1_0.errorMessage) {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.errorMessage);
            Text.fontSize(14);
            Text.fontColor({
              "id": 16777272,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.margin({
              "top": 20
            });
            Text.width("100%");
            Text.textAlign(TextAlign.Center);
          }, Text);
          Text.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(2, function () {});
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("本应用仅供娱乐和学习用途，不得用于现实飞行。");
      Text.fontSize(12);
      Text.fontColor({
        "id": 16777272,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.margin({
        "top": 20
      });
      Text.width("100%");
      Text.textAlign(TextAlign.Center);
    }, Text);
    Text.pop();
    Column.pop();
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Stack.create();
      Stack.width("100%");
      Stack.height("100%");
      Stack.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
    }, Stack);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      __Common__.create();
      __Common__.width("100%");
      __Common__.height("100%");
    }, __Common__);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*MapComponent*/;
      if (p1) {
        v0 = new MapComponent(local_1_0, {
          "mapOptions": local_1_0.mapOptions,
          "mapCallback": local_1_0.callback
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/Route.ets",
          "line": 795,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "mapOptions": local_1_0.mapOptions,
            "mapCallback": local_1_0.callback
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {});
      }
    }, {
      "name": "MapComponent"
    });
    __Common__.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.height("100%");
      Row.justifyContent(FlexAlign.Center);
      Row.alignItems(VerticalAlign.Bottom);
      Row.touchable(false);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*hdsEffect*/;
      Button.createWithLabel("查询航路");
      Button.onClick(function () {
        local_1_0.isSheetShow = true;
      });
      Button.backgroundColor(Color.Transparent);
      Button.systemMaterial(new uiMaterial.ImmersiveMaterial({
        "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
      }));
      Button.fontColor(Color.White);
      Button.width(120);
      Button.height(40);
      Button.borderRadius(20);
      Button.margin({
        "top": "auto",
        "bottom": 70
      });
      v2 = new hdsEffect.HdsEffectBuilder().shaderEffect({
        "effectType": hdsEffect.EffectType.DUAL_EDGE_FLOW_LIGHT,
        "animation": {
          "duration": 4000,
          "iterations": -1,
          "autoPlay": true,
          "onFinish": function () {
            console.info("Succeeded in finishing");
          }
        },
        "controller": local_1_0.controller,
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
      }).buildEffect();
      Button.visualEffect(v2);
    }, Button);
    Button.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isSheetShow) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.bindSheet({
              "value": local_1_0.isSheetShow,
              "changeEvent": function (p0) {
                local_1_0.isSheetShow = p0;
              }
            }, {
              "builder": function () {
                local_1_0.sheetBuilder();
              }
            }, {
              "detents": [SheetSize.MEDIUM, SheetSize.LARGE],
              "showClose": true,
              "title": {
                "title": "航路查询",
                "subtitle": "请输入起始和目标机场"
              },
              "backgroundColor": Color.Transparent,
              "systemMaterial": new uiMaterial.ImmersiveMaterial({
                "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
              })
            });
          }, Column);
          Column.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Stack.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new FullScreenTimeDemo(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/Route",
  "pageFullPath": "entry/src/main/ets/pages/Route",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
/*
* class name:L&entry/src/main/ets/pages/map&;
* Source code created from a .abc file.
*/
import { MapComponent } from "@bundle:com.huawei.hms.mapservice.kit/mapLibrary/ets/MapComponent";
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
class HuaweiMapDemo extends ViewPU {
  constructor(p0, p1, p2, p3, p4, p5) {
    let local_1_0 = this;
    if (p3 === undefined) {
      p3 = -1;
    }
    if (p4 === undefined) {
      p4 = undefined;
    }
    local_1_0 = super(p0, p2, p3, p5);
    if (typeof p4 === "function") {
      local_1_0.paramsGenerator_ = p4;
    }
    local_1_0.TAG = "HuaweiMapDemo";
    local_1_0.mapOptions = {
      "position": {
        "target": {
          "latitude": 39.9,
          "longitude": 116.4
        },
        "zoom": 6
      },
      "mapType": mapCommon.MapType.STANDARD
    };
    local_1_0.callback = function (p0, p1) {
      if (!p0) {
        local_1_0.mapController = p1;
        local_1_0.mapEventManager = local_1_0.mapController.getEventManager();
        local_1_0.mapEventManager.on("mapLoad", function () {
          console.info(local_1_0.TAG, "on-mapLoad");
          local_1_0.fetchOnlineData();
          local_1_0.loadAirportData();
          local_1_0.loadRestrictedAreas();
        });
        local_1_0.mapEventManager.on("markerClick", function (p0) {
          let v0;
          console.info(local_1_0.TAG, "markerClick: " + p0.getId() + "");
          v0 = local_1_0.markerIdToPilot.get(p0.getId());
          if (!v0) {
            v0 = local_1_0.markerIdToAirport.get(p0.getId());
            if (v0) {
              local_1_0.selectedAirport = v0;
              p0.setAnnotationVisible(true);
              local_1_0.showAirportDetail = true;
            }
          } else if (v0.type === "PILOT") {
            local_1_0.selectedPilot = v0;
            local_1_0.showPilotDetail = true;
          } else if (v0.type === "ATC") {
            local_1_0.selectedATC = v0;
            local_1_0.showATCDetail = true;
          }
        });
        local_1_0.mapEventManager.on("pointAnnotationClick", function (p0) {
          let v0 /*areaText*/, acc;
          let local_2_0;
          console.info(local_1_0.TAG, "pointAnnotationClick: " + p0.getId() + "");
          local_2_0 = local_1_0.restrictedAnnotationIdToArea.get(p0.getId());
          if (local_2_0 /*areaText*/) {
            acc = local_1_0.restrictedAreas.find(function (p0) {
              return p0.text === local_2_0;
            });
            if (acc) {
              local_1_0.selectedRestrictedArea = acc;
              local_1_0.showRestrictedAreaDetail = true;
            }
          } else {
            local_2_0 = local_1_0.firAnnotationIdToArea.get(p0.getId());
            if (local_2_0 /*areaText*/ && (v0 = local_1_0.restrictedAreas.find(function (p0) {
              return p0.text === local_2_0;
            }))) {
              local_1_0.selectedRestrictedArea = v0;
              local_1_0.showRestrictedAreaDetail = true;
            }
          }
        });
      }
    };
    local_1_0.mapController = undefined;
    local_1_0.mapEventManager = undefined;
    local_1_0.__is3DEnabled = new ObservedPropertySimplePU(false, local_1_0, "is3DEnabled");
    local_1_0.__isBuildingEnabled = new ObservedPropertySimplePU(false, local_1_0, "isBuildingEnabled");
    local_1_0.__isNightMode = new ObservedPropertySimplePU(false, local_1_0, "isNightMode");
    local_1_0.__onlineData = new ObservedPropertyObjectPU([], local_1_0, "onlineData");
    local_1_0.__airportData = new ObservedPropertyObjectPU([], local_1_0, "airportData");
    local_1_0.__restrictedAreas = new ObservedPropertyObjectPU([], local_1_0, "restrictedAreas");
    local_1_0.context = undefined;
    local_1_0.windowClass = undefined;
    local_1_0.__pilotCount = new ObservedPropertySimplePU(0, local_1_0, "pilotCount");
    local_1_0.__atcCount = new ObservedPropertySimplePU(0, local_1_0, "atcCount");
    local_1_0.__selectedATC = new ObservedPropertyObjectPU(undefined, local_1_0, "selectedATC");
    local_1_0.__selectedPilot = new ObservedPropertyObjectPU(undefined, local_1_0, "selectedPilot");
    local_1_0.__selectedAirport = new ObservedPropertyObjectPU(undefined, local_1_0, "selectedAirport");
    local_1_0.__selectedRestrictedArea = new ObservedPropertyObjectPU(undefined, local_1_0, "selectedRestrictedArea");
    local_1_0.__isSettingsSheetShow = new ObservedPropertySimplePU(false, local_1_0, "isSettingsSheetShow");
    local_1_0.__darkMode = new ObservedPropertySimplePU(mapCommon.DayNightMode.AUTO, local_1_0, "darkMode");
    local_1_0.__is3DEnabledEarth = new ObservedPropertySimplePU(false, local_1_0, "is3DEnabledEarth");
    local_1_0.__currentMapType = new ObservedPropertySimplePU(mapCommon.MapType.STANDARD, local_1_0, "currentMapType");
    local_1_0.__showPilotDetail = new ObservedPropertySimplePU(false, local_1_0, "showPilotDetail");
    local_1_0.__showATCDetail = new ObservedPropertySimplePU(false, local_1_0, "showATCDetail");
    local_1_0.__showAirportDetail = new ObservedPropertySimplePU(false, local_1_0, "showAirportDetail");
    local_1_0.__showRestrictedAreaDetail = new ObservedPropertySimplePU(false, local_1_0, "showRestrictedAreaDetail");
    local_1_0.__showRouteDetail = new ObservedPropertySimplePU(false, local_1_0, "showRouteDetail");
    local_1_0.__currentRoute = new ObservedPropertySimplePU("", local_1_0, "currentRoute");
    local_1_0.__markerIdToPilot = new ObservedPropertyObjectPU(new Map(), local_1_0, "markerIdToPilot");
    local_1_0.__markerIdToAirport = new ObservedPropertyObjectPU(new Map(), local_1_0, "markerIdToAirport");
    local_1_0.__pilotTrackHistory = new ObservedPropertyObjectPU(new Map(), local_1_0, "pilotTrackHistory");
    local_1_0.__pilotPolylines = new ObservedPropertyObjectPU(new Map(), local_1_0, "pilotPolylines");
    local_1_0.__pilotMarkers = new ObservedPropertyObjectPU(new Map(), local_1_0, "pilotMarkers");
    local_1_0.__pointAnnotations = new ObservedPropertyObjectPU(new Map(), local_1_0, "pointAnnotations");
    local_1_0.__specialSquawkCircles = new ObservedPropertyObjectPU(new Map(), local_1_0, "specialSquawkCircles");
    local_1_0.__atcControlCircles = new ObservedPropertyObjectPU(new Map(), local_1_0, "atcControlCircles");
    local_1_0.__airportMarkers = new ObservedPropertyObjectPU(new Map(), local_1_0, "airportMarkers");
    local_1_0.__restrictedAreaPolygons = new ObservedPropertyObjectPU(new Map(), local_1_0, "restrictedAreaPolygons");
    local_1_0.__restrictedAreaAnnotations = new ObservedPropertyObjectPU(new Map(), local_1_0, "restrictedAreaAnnotations");
    local_1_0.__restrictedAnnotationIdToArea = new ObservedPropertyObjectPU(new Map(), local_1_0, "restrictedAnnotationIdToArea");
    local_1_0.__showRestrictedAreas = new ObservedPropertySimplePU(true, local_1_0, "showRestrictedAreas");
    local_1_0.__showFIRAreas = new ObservedPropertySimplePU(true, local_1_0, "showFIRAreas");
    local_1_0.__firAreaPolygons = new ObservedPropertyObjectPU(new Map(), local_1_0, "firAreaPolygons");
    local_1_0.__firAreaAnnotations = new ObservedPropertyObjectPU(new Map(), local_1_0, "firAreaAnnotations");
    local_1_0.__firAnnotationIdToArea = new ObservedPropertyObjectPU(new Map(), local_1_0, "firAnnotationIdToArea");
    local_1_0.__airportArrivalCounts = new ObservedPropertyObjectPU(new Map(), local_1_0, "airportArrivalCounts");
    local_1_0.setInitiallyProvidedValue(p1);
    local_1_0.finalizeConstruction();
    return local_1_0;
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
    if (p0.is3DEnabled !== undefined) {
      this.is3DEnabled = p0.is3DEnabled;
    }
    if (p0.isBuildingEnabled !== undefined) {
      this.isBuildingEnabled = p0.isBuildingEnabled;
    }
    if (p0.isNightMode !== undefined) {
      this.isNightMode = p0.isNightMode;
    }
    if (p0.onlineData !== undefined) {
      this.onlineData = p0.onlineData;
    }
    if (p0.airportData !== undefined) {
      this.airportData = p0.airportData;
    }
    if (p0.restrictedAreas !== undefined) {
      this.restrictedAreas = p0.restrictedAreas;
    }
    if (p0.context !== undefined) {
      this.context = p0.context;
    }
    if (p0.windowClass !== undefined) {
      this.windowClass = p0.windowClass;
    }
    if (p0.pilotCount !== undefined) {
      this.pilotCount = p0.pilotCount;
    }
    if (p0.atcCount !== undefined) {
      this.atcCount = p0.atcCount;
    }
    if (p0.selectedATC !== undefined) {
      this.selectedATC = p0.selectedATC;
    }
    if (p0.selectedPilot !== undefined) {
      this.selectedPilot = p0.selectedPilot;
    }
    if (p0.selectedAirport !== undefined) {
      this.selectedAirport = p0.selectedAirport;
    }
    if (p0.selectedRestrictedArea !== undefined) {
      this.selectedRestrictedArea = p0.selectedRestrictedArea;
    }
    if (p0.isSettingsSheetShow !== undefined) {
      this.isSettingsSheetShow = p0.isSettingsSheetShow;
    }
    if (p0.darkMode !== undefined) {
      this.darkMode = p0.darkMode;
    }
    if (p0.is3DEnabledEarth !== undefined) {
      this.is3DEnabledEarth = p0.is3DEnabledEarth;
    }
    if (p0.currentMapType !== undefined) {
      this.currentMapType = p0.currentMapType;
    }
    if (p0.showPilotDetail !== undefined) {
      this.showPilotDetail = p0.showPilotDetail;
    }
    if (p0.showATCDetail !== undefined) {
      this.showATCDetail = p0.showATCDetail;
    }
    if (p0.showAirportDetail !== undefined) {
      this.showAirportDetail = p0.showAirportDetail;
    }
    if (p0.showRestrictedAreaDetail !== undefined) {
      this.showRestrictedAreaDetail = p0.showRestrictedAreaDetail;
    }
    if (p0.showRouteDetail !== undefined) {
      this.showRouteDetail = p0.showRouteDetail;
    }
    if (p0.currentRoute !== undefined) {
      this.currentRoute = p0.currentRoute;
    }
    if (p0.markerIdToPilot !== undefined) {
      this.markerIdToPilot = p0.markerIdToPilot;
    }
    if (p0.markerIdToAirport !== undefined) {
      this.markerIdToAirport = p0.markerIdToAirport;
    }
    if (p0.pilotTrackHistory !== undefined) {
      this.pilotTrackHistory = p0.pilotTrackHistory;
    }
    if (p0.pilotPolylines !== undefined) {
      this.pilotPolylines = p0.pilotPolylines;
    }
    if (p0.pilotMarkers !== undefined) {
      this.pilotMarkers = p0.pilotMarkers;
    }
    if (p0.pointAnnotations !== undefined) {
      this.pointAnnotations = p0.pointAnnotations;
    }
    if (p0.specialSquawkCircles !== undefined) {
      this.specialSquawkCircles = p0.specialSquawkCircles;
    }
    if (p0.atcControlCircles !== undefined) {
      this.atcControlCircles = p0.atcControlCircles;
    }
    if (p0.airportMarkers !== undefined) {
      this.airportMarkers = p0.airportMarkers;
    }
    if (p0.restrictedAreaPolygons !== undefined) {
      this.restrictedAreaPolygons = p0.restrictedAreaPolygons;
    }
    if (p0.restrictedAreaAnnotations !== undefined) {
      this.restrictedAreaAnnotations = p0.restrictedAreaAnnotations;
    }
    if (p0.restrictedAnnotationIdToArea !== undefined) {
      this.restrictedAnnotationIdToArea = p0.restrictedAnnotationIdToArea;
    }
    if (p0.showRestrictedAreas !== undefined) {
      this.showRestrictedAreas = p0.showRestrictedAreas;
    }
    if (p0.showFIRAreas !== undefined) {
      this.showFIRAreas = p0.showFIRAreas;
    }
    if (p0.firAreaPolygons !== undefined) {
      this.firAreaPolygons = p0.firAreaPolygons;
    }
    if (p0.firAreaAnnotations !== undefined) {
      this.firAreaAnnotations = p0.firAreaAnnotations;
    }
    if (p0.firAnnotationIdToArea !== undefined) {
      this.firAnnotationIdToArea = p0.firAnnotationIdToArea;
    }
    if (p0.airportArrivalCounts !== undefined) {
      this.airportArrivalCounts = p0.airportArrivalCounts;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__is3DEnabled.purgeDependencyOnElmtId(p0);
    this.__isBuildingEnabled.purgeDependencyOnElmtId(p0);
    this.__isNightMode.purgeDependencyOnElmtId(p0);
    this.__onlineData.purgeDependencyOnElmtId(p0);
    this.__airportData.purgeDependencyOnElmtId(p0);
    this.__restrictedAreas.purgeDependencyOnElmtId(p0);
    this.__pilotCount.purgeDependencyOnElmtId(p0);
    this.__atcCount.purgeDependencyOnElmtId(p0);
    this.__selectedATC.purgeDependencyOnElmtId(p0);
    this.__selectedPilot.purgeDependencyOnElmtId(p0);
    this.__selectedAirport.purgeDependencyOnElmtId(p0);
    this.__selectedRestrictedArea.purgeDependencyOnElmtId(p0);
    this.__isSettingsSheetShow.purgeDependencyOnElmtId(p0);
    this.__darkMode.purgeDependencyOnElmtId(p0);
    this.__is3DEnabledEarth.purgeDependencyOnElmtId(p0);
    this.__currentMapType.purgeDependencyOnElmtId(p0);
    this.__showPilotDetail.purgeDependencyOnElmtId(p0);
    this.__showATCDetail.purgeDependencyOnElmtId(p0);
    this.__showAirportDetail.purgeDependencyOnElmtId(p0);
    this.__showRestrictedAreaDetail.purgeDependencyOnElmtId(p0);
    this.__showRouteDetail.purgeDependencyOnElmtId(p0);
    this.__currentRoute.purgeDependencyOnElmtId(p0);
    this.__markerIdToPilot.purgeDependencyOnElmtId(p0);
    this.__markerIdToAirport.purgeDependencyOnElmtId(p0);
    this.__pilotTrackHistory.purgeDependencyOnElmtId(p0);
    this.__pilotPolylines.purgeDependencyOnElmtId(p0);
    this.__pilotMarkers.purgeDependencyOnElmtId(p0);
    this.__pointAnnotations.purgeDependencyOnElmtId(p0);
    this.__specialSquawkCircles.purgeDependencyOnElmtId(p0);
    this.__atcControlCircles.purgeDependencyOnElmtId(p0);
    this.__airportMarkers.purgeDependencyOnElmtId(p0);
    this.__restrictedAreaPolygons.purgeDependencyOnElmtId(p0);
    this.__restrictedAreaAnnotations.purgeDependencyOnElmtId(p0);
    this.__restrictedAnnotationIdToArea.purgeDependencyOnElmtId(p0);
    this.__showRestrictedAreas.purgeDependencyOnElmtId(p0);
    this.__showFIRAreas.purgeDependencyOnElmtId(p0);
    this.__firAreaPolygons.purgeDependencyOnElmtId(p0);
    this.__firAreaAnnotations.purgeDependencyOnElmtId(p0);
    this.__firAnnotationIdToArea.purgeDependencyOnElmtId(p0);
    this.__airportArrivalCounts.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__is3DEnabled.aboutToBeDeleted();
    this.__isBuildingEnabled.aboutToBeDeleted();
    this.__isNightMode.aboutToBeDeleted();
    this.__onlineData.aboutToBeDeleted();
    this.__airportData.aboutToBeDeleted();
    this.__restrictedAreas.aboutToBeDeleted();
    this.__pilotCount.aboutToBeDeleted();
    this.__atcCount.aboutToBeDeleted();
    this.__selectedATC.aboutToBeDeleted();
    this.__selectedPilot.aboutToBeDeleted();
    this.__selectedAirport.aboutToBeDeleted();
    this.__selectedRestrictedArea.aboutToBeDeleted();
    this.__isSettingsSheetShow.aboutToBeDeleted();
    this.__darkMode.aboutToBeDeleted();
    this.__is3DEnabledEarth.aboutToBeDeleted();
    this.__currentMapType.aboutToBeDeleted();
    this.__showPilotDetail.aboutToBeDeleted();
    this.__showATCDetail.aboutToBeDeleted();
    this.__showAirportDetail.aboutToBeDeleted();
    this.__showRestrictedAreaDetail.aboutToBeDeleted();
    this.__showRouteDetail.aboutToBeDeleted();
    this.__currentRoute.aboutToBeDeleted();
    this.__markerIdToPilot.aboutToBeDeleted();
    this.__markerIdToAirport.aboutToBeDeleted();
    this.__pilotTrackHistory.aboutToBeDeleted();
    this.__pilotPolylines.aboutToBeDeleted();
    this.__pilotMarkers.aboutToBeDeleted();
    this.__pointAnnotations.aboutToBeDeleted();
    this.__specialSquawkCircles.aboutToBeDeleted();
    this.__atcControlCircles.aboutToBeDeleted();
    this.__airportMarkers.aboutToBeDeleted();
    this.__restrictedAreaPolygons.aboutToBeDeleted();
    this.__restrictedAreaAnnotations.aboutToBeDeleted();
    this.__restrictedAnnotationIdToArea.aboutToBeDeleted();
    this.__showRestrictedAreas.aboutToBeDeleted();
    this.__showFIRAreas.aboutToBeDeleted();
    this.__firAreaPolygons.aboutToBeDeleted();
    this.__firAreaAnnotations.aboutToBeDeleted();
    this.__firAnnotationIdToArea.aboutToBeDeleted();
    this.__airportArrivalCounts.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get is3DEnabled() {
    return this.__is3DEnabled.get();
  }
  set is3DEnabled(p0) {
    this.__is3DEnabled.set(p0);
  }
  get isBuildingEnabled() {
    return this.__isBuildingEnabled.get();
  }
  set isBuildingEnabled(p0) {
    this.__isBuildingEnabled.set(p0);
  }
  get isNightMode() {
    return this.__isNightMode.get();
  }
  set isNightMode(p0) {
    this.__isNightMode.set(p0);
  }
  get onlineData() {
    return this.__onlineData.get();
  }
  set onlineData(p0) {
    this.__onlineData.set(p0);
  }
  get airportData() {
    return this.__airportData.get();
  }
  set airportData(p0) {
    this.__airportData.set(p0);
  }
  get restrictedAreas() {
    return this.__restrictedAreas.get();
  }
  set restrictedAreas(p0) {
    this.__restrictedAreas.set(p0);
  }
  get pilotCount() {
    return this.__pilotCount.get();
  }
  set pilotCount(p0) {
    this.__pilotCount.set(p0);
  }
  get atcCount() {
    return this.__atcCount.get();
  }
  set atcCount(p0) {
    this.__atcCount.set(p0);
  }
  get selectedATC() {
    return this.__selectedATC.get();
  }
  set selectedATC(p0) {
    this.__selectedATC.set(p0);
  }
  get selectedPilot() {
    return this.__selectedPilot.get();
  }
  set selectedPilot(p0) {
    this.__selectedPilot.set(p0);
  }
  get selectedAirport() {
    return this.__selectedAirport.get();
  }
  set selectedAirport(p0) {
    this.__selectedAirport.set(p0);
  }
  get selectedRestrictedArea() {
    return this.__selectedRestrictedArea.get();
  }
  set selectedRestrictedArea(p0) {
    this.__selectedRestrictedArea.set(p0);
  }
  get isSettingsSheetShow() {
    return this.__isSettingsSheetShow.get();
  }
  set isSettingsSheetShow(p0) {
    this.__isSettingsSheetShow.set(p0);
  }
  get darkMode() {
    return this.__darkMode.get();
  }
  set darkMode(p0) {
    this.__darkMode.set(p0);
  }
  get is3DEnabledEarth() {
    return this.__is3DEnabledEarth.get();
  }
  set is3DEnabledEarth(p0) {
    this.__is3DEnabledEarth.set(p0);
  }
  get currentMapType() {
    return this.__currentMapType.get();
  }
  set currentMapType(p0) {
    this.__currentMapType.set(p0);
  }
  get showPilotDetail() {
    return this.__showPilotDetail.get();
  }
  set showPilotDetail(p0) {
    this.__showPilotDetail.set(p0);
  }
  get showATCDetail() {
    return this.__showATCDetail.get();
  }
  set showATCDetail(p0) {
    this.__showATCDetail.set(p0);
  }
  get showAirportDetail() {
    return this.__showAirportDetail.get();
  }
  set showAirportDetail(p0) {
    this.__showAirportDetail.set(p0);
  }
  get showRestrictedAreaDetail() {
    return this.__showRestrictedAreaDetail.get();
  }
  set showRestrictedAreaDetail(p0) {
    this.__showRestrictedAreaDetail.set(p0);
  }
  get showRouteDetail() {
    return this.__showRouteDetail.get();
  }
  set showRouteDetail(p0) {
    this.__showRouteDetail.set(p0);
  }
  get currentRoute() {
    return this.__currentRoute.get();
  }
  set currentRoute(p0) {
    this.__currentRoute.set(p0);
  }
  get markerIdToPilot() {
    return this.__markerIdToPilot.get();
  }
  set markerIdToPilot(p0) {
    this.__markerIdToPilot.set(p0);
  }
  get markerIdToAirport() {
    return this.__markerIdToAirport.get();
  }
  set markerIdToAirport(p0) {
    this.__markerIdToAirport.set(p0);
  }
  get pilotTrackHistory() {
    return this.__pilotTrackHistory.get();
  }
  set pilotTrackHistory(p0) {
    this.__pilotTrackHistory.set(p0);
  }
  get pilotPolylines() {
    return this.__pilotPolylines.get();
  }
  set pilotPolylines(p0) {
    this.__pilotPolylines.set(p0);
  }
  get pilotMarkers() {
    return this.__pilotMarkers.get();
  }
  set pilotMarkers(p0) {
    this.__pilotMarkers.set(p0);
  }
  get pointAnnotations() {
    return this.__pointAnnotations.get();
  }
  set pointAnnotations(p0) {
    this.__pointAnnotations.set(p0);
  }
  get specialSquawkCircles() {
    return this.__specialSquawkCircles.get();
  }
  set specialSquawkCircles(p0) {
    this.__specialSquawkCircles.set(p0);
  }
  get atcControlCircles() {
    return this.__atcControlCircles.get();
  }
  set atcControlCircles(p0) {
    this.__atcControlCircles.set(p0);
  }
  get airportMarkers() {
    return this.__airportMarkers.get();
  }
  set airportMarkers(p0) {
    this.__airportMarkers.set(p0);
  }
  get restrictedAreaPolygons() {
    return this.__restrictedAreaPolygons.get();
  }
  set restrictedAreaPolygons(p0) {
    this.__restrictedAreaPolygons.set(p0);
  }
  get restrictedAreaAnnotations() {
    return this.__restrictedAreaAnnotations.get();
  }
  set restrictedAreaAnnotations(p0) {
    this.__restrictedAreaAnnotations.set(p0);
  }
  get restrictedAnnotationIdToArea() {
    return this.__restrictedAnnotationIdToArea.get();
  }
  set restrictedAnnotationIdToArea(p0) {
    this.__restrictedAnnotationIdToArea.set(p0);
  }
  get showRestrictedAreas() {
    return this.__showRestrictedAreas.get();
  }
  set showRestrictedAreas(p0) {
    this.__showRestrictedAreas.set(p0);
  }
  get showFIRAreas() {
    return this.__showFIRAreas.get();
  }
  set showFIRAreas(p0) {
    this.__showFIRAreas.set(p0);
  }
  get firAreaPolygons() {
    return this.__firAreaPolygons.get();
  }
  set firAreaPolygons(p0) {
    this.__firAreaPolygons.set(p0);
  }
  get firAreaAnnotations() {
    return this.__firAreaAnnotations.get();
  }
  set firAreaAnnotations(p0) {
    this.__firAreaAnnotations.set(p0);
  }
  get firAnnotationIdToArea() {
    return this.__firAnnotationIdToArea.get();
  }
  set firAnnotationIdToArea(p0) {
    this.__firAnnotationIdToArea.set(p0);
  }
  get airportArrivalCounts() {
    return this.__airportArrivalCounts.get();
  }
  set airportArrivalCounts(p0) {
    this.__airportArrivalCounts.set(p0);
  }
  static getEntryName() {
    return "HuaweiMapDemo";
  }
  aboutToAppear() {
    let local_1_0 = this;
    local_1_0.context = getContext(local_1_0);
    if (local_1_0.context) {
      local_1_0.windowClass = local_1_0.context.windowStage.getMainWindowSync();
    }
    local_1_0.fetchOnlineData();
    setInterval(function () {
      local_1_0.fetchOnlineData();
    }, 5000);
  }
  fetchOnlineData() {
    let local_1_0;
    let local_1_1 = this;
    try {
      local_1_0 = http.createHttp();
      local_1_0.request("https://system.ldpfly.cn/map/get_online_data.php", function (p0, p1) {
        let v0 /*httpRequest*/;
        if (!p0) {
          v0 = JSON.parse(p1.result);
          if (v0.status === "success" && v0.data) {
            local_1_1.pilotCount = v0.data.filter(function (p0) {
              return p0.type === "PILOT";
            }).length;
            local_1_1.atcCount = v0.data.filter(function (p0) {
              return p0.type === "ATC";
            }).length;
            local_1_1.onlineData = v0.data;
            local_1_1.updateMapMarkers();
            local_1_1.updatePilotTraces();
            local_1_1.updateSpecialSquawkCircles();
            local_1_1.updateATCCircles();
            local_1_1.calculateAirportArrivalCounts();
          } else {
            v0 = "Failed to fetch online data: " + (v0.message || "Unknown error");
            console.error(local_1_1.TAG, v0);
          }
        } else {
          console.error(local_1_1.TAG, "HTTP request failed: " + p0);
        }
        local_1_0.destroy();
      });
    } catch (catchAcc) {
      console.error(local_1_1.TAG, "Exception in fetchOnlineData: " + catchAcc);
    }
  }
  loadRestrictedAreas() {
    let v0 = [{
      "coordinates": [[121.7833, 33.1833], [125, 33.1833], [128.3333, 31], [125, 25.6333], [123, 24.75], [120.9667, 26.7333], [121.7833, 33.1833]],
      "text": "中华人民共和国东海防空识别区"
    }, {
      "coordinates": [[116.304, 39.9458], [116.428, 39.9464], [116.4364, 39.871], [116.304, 39.867], [116.304, 39.9458]],
      "text": "北京市空中禁区"
    }, {
      "coordinates": [[109.2167, 40.8333], [109.2167, 40.875], [109.6167, 40.875], [109.6167, 40.8333], [109.2167, 40.8333]],
      "text": "靶场 Firing range-1"
    }, {
      "coordinates": [[107.7083, 40.2867], [108.2753, 40.3053], [108.5667, 40.1833], [108.45, 39.9833], [108.1, 39.8], [107.8, 39.9333], [107.7083, 40.2867]],
      "text": "限制除我国专机、重要任务以外的航空器进入-1"
    }, {
      "coordinates": [[119.1667, 39.6667], [119.5833, 39.6667], [119.6667, 39.5833], [119.6667, 39.3333], [119.1667, 39.3333], [119.1667, 39.6667]],
      "text": "靶场 Firing range-2"
    }, {
      "coordinates": [[119.1667, 39.4167], [119.6667, 39.4167], [119.6667, 39.1667], [119.1667, 39.1667], [119.1667, 39.4167]],
      "text": "靶场 Firing range-3"
    }, {
      "coordinates": [[115.4992, 39.2783], [115.4908, 39.2806], [115.4908, 39.2698], [115.5002, 39.2659], [115.4992, 39.2783]],
      "text": "限制任何航空器进入-1"
    }, {
      "coordinates": [[115.9236, 39.3764], [115.9589, 39.3697], [115.9583, 39.3656], [115.9167, 39.3722], [115.9236, 39.3764]],
      "text": "限制任何航空器进入-2"
    }];
    let v1 = {
      "coordinates": [[97.5, 41.6667], [101, 41.6667], [102.5333, 41.25], [102.5333, 40.5], [102, 40.5], [102, 41.1667], [97.5, 41.1667], [97.5, 41.6667]],
      "text": "限制任何航空器进入-3"
    };
    v0[8] = v1;
    v0[9] = {
      "coordinates": [[103.5, 38.7], [104.1667, 37.5833], [104.6667, 37.85], [103.5667, 38.8], [103.5, 38.7]],
      "text": "限制任何航空器进入-4"
    };
    v0[10] = {
      "coordinates": [[103.6667, 39], [104.5, 38.8], [105.705, 38.4333], [104.8333, 37.95], [103.605, 38.8883], [103.6667, 39]],
      "text": "限制任何航空器进入-5"
    };
    v0[11] = {
      "coordinates": [[105.5, 39.75], [104, 39.4167], [103.8333, 39.2167], [105.2473, 38.8203], [105.6233, 38.9683], [105.5, 39.75]],
      "text": "限制任何航空器进入-6"
    };
    v0[12] = {
      "coordinates": [[98.4833, 40.0333], [98.0833, 40.3333], [100.5, 40.0833], [100.5, 39.8333], [98.4833, 40.0333]],
      "text": "限制任何航空器进入-7"
    };
    v0[13] = {
      "coordinates": [[98.15, 39.6667], [100.0167, 39.5167], [99.6, 38.8333], [97.8333, 39.5833], [97.8833, 39.65], [98.15, 39.6667]],
      "text": "限制任何航空器进入-8"
    };
    v1 = {
      "coordinates": [[96.2833, 40.4923], [96.6833, 40.5143], [96.8167, 40.029], [96.6667, 39.8757], [96.2336, 39.8342], [95.9766, 39.9345], [95.9667, 40.129], [96.2833, 40.4923]],
      "text": "限制除我国专机、重要任务以外的航空器进入-2"
    };
    v0[14] = v1;
    v1 = {
      "coordinates": [[96.2833, 40.4923], [96.6833, 40.514], [96.8167, 40.0323], [96.6667, 39.879], [96.2336, 39.8342], [95.9763, 39.9345], [95.9667, 40.1323], [96.2833, 40.4923]],
      "text": "靶场 Firing range-4"
    };
    v0[15] = v1;
    v0[16] = {
      "coordinates": [[109.8583, 34.5653], [109.8583, 34.5472], [110.2194, 34.6253], [110.2183, 34.6539], [109.8583, 34.5653]],
      "text": "靶场 Firing range-5"
    };
    v0[17] = {
      "coordinates": [[108.7083, 35.25], [108.2639, 35.3222], [108, 35.5], [107.999, 35.7916], [108.9647, 36.244], [108.7083, 35.25]],
      "text": "限制任何航空器进入-9"
    };
    v0[18] = {
      "coordinates": [[103.25, 25.1833], [103.25, 25.2833], [103.3747, 25.2833], [103.3747, 25.1833], [103.25, 25.1833]],
      "text": "靶场 Firing range-6"
    };
    v1 = {
      "coordinates": [[102.8528, 24.627], [102.8931, 24.6386], [102.9458, 24.627], [102.9574, 24.6094], [102.9587, 24.5656], [102.9472, 24.5144], [102.8547, 24.5132], [102.8547, 24.5397], [102.8528, 24.627]],
      "text": "限制任何航空器进入-10"
    };
    v0[19] = v1;
    v1 = {
      "coordinates": [[102.9189, 24.514], [102.9036, 24.4783], [102.9058, 24.4267], [102.8735, 24.3619], [102.8547, 24.3523], [102.8758, 24.3908], [102.8519, 24.4336], [102.8683, 24.4861], [102.8547, 24.5132], [102.9189, 24.514]],
      "text": "限制任何航空器进入-11"
    };
    v0[20] = v1;
    v0[21] = {
      "coordinates": [[104.145, 31.6206], [104.1583, 31.5364], [103.6975, 31.4874], [103.6878, 31.5686], [104.145, 31.6206]],
      "text": "靶场 Firing range-12"
    };
    v0[22] = {
      "coordinates": [[103.6667, 31.0296], [103.657, 31.0294], [103.6614, 31.032], [103.6658, 31.0326], [103.6667, 31.0296]],
      "text": "限制任何航空器进入-12"
    };
    v0[23] = {
      "coordinates": [[119.1667, 31.95], [118.9167, 31.9667], [118.9167, 32.0833], [119.0833, 32.0833], [119.1667, 31.95]],
      "text": "靶场 Firing range-13"
    };
    v0[24] = {
      "coordinates": [[117.8333, 32.5833], [118.3333, 32.5833], [118.3333, 32.25], [117.8333, 32.25], [117.8333, 32.5833]],
      "text": "靶场 Firing range-14"
    };
    v0[25] = {
      "coordinates": [[119.2533, 37.0083], [119.4207, 37.038], [119.495, 37.1667], [119.1917, 37.1667], [119.2533, 37.0083]],
      "text": "限制任何航空器进入-13"
    };
    v0[26] = {
      "coordinates": [[92.0967, 42.5665], [92.2263, 42.5998], [92.915, 42.4665], [92.6763, 42.0265], [92.2758, 42.1744], [91.9827, 42.3658], [92.0967, 42.5665]],
      "text": "限制除我国专机、重要任务以外的航空器进入-3"
    };
    v0[27] = {
      "coordinates": [[122.3333, 45.6667], [123, 45.6667], [123, 46.3333], [122.3333, 46.3333], [122.3333, 45.6667]],
      "text": "靶场 Firing range-15"
    };
    v0[28] = {
      "coordinates": [[122.8333, 45.1667], [122.8759, 45.0116], [122.8575, 44.952], [122.5167, 44.9833], [122.4333, 45.1333], [122.8333, 45.1667]],
      "text": "靶场 Firing range-16"
    };
    v0[29] = {
      "coordinates": [[123.3383, 47.05], [123.0658, 46.992], [122.8833, 47.4667], [122.9167, 47.4675], [123.3383, 47.05]],
      "text": "靶场 Firing range-17"
    };
    v0[30] = {
      "coordinates": [[124.4642, 47.5293], [124.4575, 47.5125], [125.0483, 47.3917], [125.0683, 47.4647], [124.4642, 47.5293]],
      "text": "靶场 Firing range-18"
    };
    v0[31] = {
      "coordinates": [[123.5167, 42.1083], [123.263, 42.1897], [123.2453, 42.1487], [123.5167, 42.1083]],
      "text": "靶场 Firing range-19"
    };
    v0[32] = {
      "coordinates": [[121.4917, 39.0383], [121.3083, 38.9333], [121.3667, 39.0383], [121.4917, 39.0383]],
      "text": "靶场 Firing range-20"
    };
    v1 = {
      "coordinates": [[123.3708, 41.7611], [123.3139, 41.775], [123.3114, 41.8078], [123.3567, 41.8289], [123.4147, 41.8164], [123.4358, 41.8186], [123.4681, 41.8125], [123.4525, 41.7683], [123.3708, 41.7611]],
      "text": "限制任何航空器进入-14"
    };
    v0[33] = v1;
    v0[34] = {
      "coordinates": [[122.35, 45.2], [122.3133, 45.2], [121.9417, 45.6333], [122.35, 45.6333], [122.35, 45.2]],
      "text": "限制任何航空器进入-15"
    };
    v0[35] = {
      "coordinates": [[128.045, 43.3725], [127.8567, 43.3819], [127.8633, 43.3344], [128.045, 43.3725]],
      "text": "限制任何航空器进入-16"
    };
    v0[36] = {
      "coordinates": [[124.0825, 47.3847], [124.5333, 47.4583], [124.5333, 47.35], [124.0825, 47.3847]],
      "text": "限制任何航空器进入-17"
    };
    v0[37] = {
      "coordinates": [[111.0004, 20.1116], [111.4452, 20.2054], [111.5408, 19.421], [111.0928, 19.3233], [111.0004, 20.1116]],
      "text": "每日 Daily: 0030-1200 对空射击 Ground to air firing"
    };
    v0[38] = {
      "coordinates": [[110.4826, 19.064], [111.0906, 18.4509], [110.3206, 18.0849], [110.0055, 18.2133], [110.4826, 19.064]],
      "text": "每日 Daily: 0030-1400 对空射击 Ground to air firing"
    };
    v0[39] = {
      "coordinates": [[110.5349, 17.0026], [110.3336, 16.4438], [110.5826, 16.1438], [111.1843, 16.3029], [110.5349, 17.0026]],
      "text": "每日 Daily: 2300-0030 (Next day) 对空射击 Ground to air firing"
    };
    v0[40] = {
      "coordinates": [[109.2, 18.1], [109.2, 17.3], [110, 17.3], [110, 18.1], [109.2, 18.1]],
      "text": "每日 Daily: 0200-1300 对空射击 Ground to air firing"
    };
    v0[41] = {
      "coordinates": [[123, 30.42], [123.23, 30.42], [123.23, 30.28], [123, 30.28], [123, 30.42]],
      "text": "by NOTAM 对空射击 Ground to air firing-1"
    };
    v0[42] = {
      "coordinates": [[123.4503, 31.1], [123.4503, 30.3], [124.3003, 30.3], [124.3003, 31.1], [123.4503, 31.1]],
      "text": "by NOTAM 对空射击 Ground to air firing-2"
    };
    v0[43] = {
      "coordinates": [[122.45, 29.46], [122.45, 28.46], [123.2, 28.46], [123.2, 29.46], [122.45, 29.46]],
      "text": "by NOTAM 对空射击 Ground to air firing-3"
    };
    v0[44] = {
      "coordinates": [[122, 27.5], [122.3, 27.5], [122.3, 27], [121.3, 27], [122, 27.5]],
      "text": "by NOTAM 对空射击 Ground to air firing-4"
    };
    v0[45] = {
      "coordinates": [[123, 32.3], [122.513, 31.473], [123.15, 31.503], [123.15, 32.3], [123, 32.3]],
      "text": "by NOTAM 对空射击 Ground to air firing-5"
    };
    v0[46] = {
      "coordinates": [[123.45, 32.3], [123.45, 32.06], [124, 32.1], [124, 32.3], [123.45, 32.3]],
      "text": "by NOTAM 对空射击 Ground to air firing-6"
    };
    v0[47] = {
      "coordinates": [[122.27, 28.45], [123, 28.45], [122.3, 28], [122, 28], [122.27, 28.45]],
      "text": "by NOTAM 对空射击 Ground to air firing-7"
    };
    v0[48] = {
      "coordinates": [[118.54, 23.51], [119.15, 23.34], [118.23, 23.04], [118.13, 23.08], [118.54, 23.51]],
      "text": "中国台湾空軍作戰指揮部 昼夜连续限航(中国台北飞航提供)"
    };
    v0[49] = {
      "coordinates": [[122.2, 27.2], [122.43, 27.2], [121.52, 26.18], [121.22, 26.18], [122.2, 27.2]],
      "text": "中国台湾空軍作戰指揮部 昼夜连续限航-1(中国台北飞航提供)"
    };
    v0[50] = {
      "coordinates": [[120.48, 25.48], [121.2, 25.48], [120.23, 24.52], [119.55, 24.52], [120.48, 25.48]],
      "text": "中国台湾空軍作戰指揮部 昼夜连续限航-2(中国台北飞航提供)"
    };
    v0[51] = {
      "coordinates": [[119.5, 24.48], [120.2, 24.48], [119.27, 23.55], [119.08, 24.1], [119.5, 24.48]],
      "text": "中国台湾空軍作戰指揮部 昼夜连续限航-3(中国台北飞航提供)"
    };
    v0[52] = {
      "coordinates": [[118.55, 22.34], [119.39, 22.59], [119.37, 22.16], [118.55, 22.21], [118.55, 22.34]],
      "text": "中国台湾空軍作戰指揮部 昼夜连续限航-4(中国台北飞航提供)"
    };
    v0[53] = {
      "coordinates": [[121.313, 25.0954], [121.35, 25.0954], [121.35, 25.0434], [121.3301, 25.0434], [121.313, 25.0502], [121.313, 25.0954]],
      "text": "中国台湾空軍第五戰術混合聯隊/空軍作戰指揮部 日出至日沒限航-1(中国台北飞航提供)"
    };
    v0[54] = {
      "coordinates": [[119.2529, 22.3454], [119.2529, 22.5454], [119.4529, 22.5454], [119.4529, 22.3454], [119.2529, 22.3454]],
      "text": "中国台湾海軍教育訓練暨準則發展指揮部 限航時段：週一至週五實施，時段為0000-0900UTC(中国台北飞航提供)"
    };
    v0[55] = {
      "coordinates": [[120.9, 24.9333], [120.9333, 24.9333], [120.9683, 24.8683], [120.9167, 24.875], [120.8833, 24.875], [120.9, 24.9333]],
      "text": "中国台湾陸軍裝甲兵訓練指揮部 發布飛航公告後實施(中国台北飞航提供)"
    };
    v0[56] = {
      "coordinates": [[122.005, 25.465], [122.005, 25.3328], [122.205, 25.3328], [122.205, 25.465], [122.005, 25.465]],
      "text": "中国台湾海軍131艦隊 限航時段：週一至週五實施，時段為0000-0900UTC(中国台北飞航提供)"
    };
    v0[57] = {
      "coordinates": [[120.2715, 22.6483], [120.0882, 22.7158], [120.2542, 22.7158], [120.2715, 22.6483]],
      "text": "中国台湾海軍教育訓練暨準則發展指揮部 發布飛航公告後實施(中国台北飞航提供)"
    };
    v0[58] = {
      "coordinates": [[121.49, 24.48], [121.5, 24.5], [121.55, 24.5], [121.55, 24.4], [121.5, 24.42], [121.49, 24.44], [121.49, 24.48]],
      "text": "中国台湾軍備局規格鑑測中心兵器試驗場 週二至週五實施4月至9月，時段為0100-0400， 0600-1000UTC。10月至隔年3月，時段為0100-0400， 0500-0900UTC(中国台北飞航提供)"
    };
    v0[59] = {
      "coordinates": [[120.4578, 22.3658], [120.6293, 22.3183], [120.6833, 22.1597], [120.4578, 22.3658]],
      "text": "中国台湾國軍防空砲兵部隊訓練中心 發布飛航公告後實施(中国台北飞航提供)"
    };
    v0[60] = {
      "coordinates": [[120.1833, 23.4289], [120.1665, 23.4989], [120.1833, 23.5678], [120.1833, 23.4289]],
      "text": "中国台湾空軍第四戰術戰鬥機聯隊 昼夜连续限航(中国台北飞航提供)"
    };
    v0[61] = {
      "coordinates": [[119.2578, 23.4989], [119.2578, 23.6658], [119.0882, 23.6658], [119.0882, 23.4989], [119.2578, 23.4989]],
      "text": "中国台湾海軍146艦隊 發布飛航公告後實施(中国台北飞航提供)"
    };
    v0[62] = {
      "coordinates": [[122.0081, 22.4481], [122.0081, 21.5481], [121.6714, 21.6981], [121.6714, 22.2481], [122.0081, 22.4481]],
      "text": "中国台湾空軍作戰指揮部 日出至日沒限航(不影響管制空域內民航機之正常活動)(中国台北飞航提供)"
    };
    v0[63] = {
      "coordinates": [[121.0215, 21.5981], [121.6381, 21.2781], [121.4515, 21.0781], [120.9881, 21.0781], [121.0215, 21.5981]],
      "text": "中国台湾空軍作戰指揮部 日出至日沒限航(不影響管制空域內民航機之正常活動)-1(中国台北飞航提供)"
    };
    v0[64] = {
      "coordinates": [[121.518, 25.0464], [121.5015, 25.0397], [121.5057, 25.025], [121.521, 25.0312], [121.518, 25.0464]],
      "text": "中国台湾總統府侍衛室 昼夜连续限航 任何航空器未經核准前不得進入(中国台北飞航提供)"
    };
    v0[65] = {
      "coordinates": [[117.5, 21], [121.5, 21], [123, 22.5], [123, 29], [117.5, 29], [117.5, 21]],
      "text": "①中国台湾飞航区域/台北飞行情报区(中国台北飞航提供)"
    };
    v1 = {
      "coordinates": [[113.9617, 22.4422], [113.9358, 22.4133], [113.9228, 22.414], [113.9233, 22.3928], [113.9264, 22.3772], [113.9322, 22.3758], [113.9383, 22.3747], [113.9589, 22.3994], [113.9806, 22.4358], [113.9617, 22.4422]],
      "text": "活动时间由 NOTAM 通知 炮火射击(中国香港民航处)"
    };
    v0[66] = v1;
    v0[67] = {
      "coordinates": [[114.4333, 22.3333], [114.5, 22.3333], [114.5, 22.2667], [114.4333, 22.2667], [114.4333, 22.3333]],
      "text": "活动时间由 NOTAM 通知 警察开火(中国香港民航处)"
    };
    v0[68] = {
      "coordinates": [[111.0007, 20.1861], [111.742, 20.345], [111.9013, 19.7028], [111.1547, 19.5389], [111.0007, 20.1861]],
      "text": "每日: 0030 - 1200 地对空射击(中国香港民航处)"
    };
    v1 = {
      "coordinates": [[115.3547, 45.3881], [117.5167, 43.245], [118.0833, 42.25], [119.35, 39.9], [119.8667, 39.5], [120, 38.25], [119.55, 38.1167], [117.5, 37.485], [115.4, 36.6667], [114.5, 36.3167], [113.8097, 36.0667], [110.25, 34.5333], [110.3, 35.5333], [110.7333, 37.4667], [110.6, 38.3667], [109.6833, 38.7333], [108.5, 39.4333], [107.002, 40.3118], [105.9167, 40.7167], [105.2292, 41.7419], [115.3547, 45.3881]],
      "text": "北京飞行情报区 Beijing FIR"
    };
    v0[69] = v1;
    v1 = {
      "coordinates": [[105.5417, 23.1958], [105.8, 24.65], [107.65, 25.7], [109.3167, 26.5833], [109.3833, 28.7833], [109.4, 29.5167], [113.1183, 29.3833], [114.5667, 29.0333], [113.95, 26.7], [114.1167, 26.05], [114.8707, 25.7667], [115.4167, 25.0917], [115.4083, 24.6733], [116.7, 24.3667], [117.1833, 23.7], [117.5, 23.5], [117.5, 23], [115.6667, 22.4083], [114.5, 22.4083], [113.8667, 22.3583], [111.5, 19.5], [111.5, 20.5], [108.05, 20.5], [108.2139, 21.2139], [105.5417, 23.1958]],
      "text": "广州飞行情报区 Guangzhou FIR"
    };
    v0[70] = v1;
    v0[71] = {
      "coordinates": [[113.8667, 22.3583], [113.6989, 22.1594], [113.6662, 22.2294], [113.8306, 22.4094], [113.9156, 22.4456], [113.8667, 22.4083], [113.8667, 22.3583]],
      "text": "香港空中交通管制服务代理区 Hong Kong ATC Service Area"
    };
    v0[72] = {
      "coordinates": [[117.5, 23.6667], [117.5, 21], [114, 16.6667], [111.5, 19.5], [111.5, 21.4167], [117.5, 23.6667]],
      "text": "香港飞行情报区 Hong Kong FIR"
    };
    v1 = {
      "coordinates": [[81.6217, 30.4417], [84.053, 32.3011], [87.3833, 36.4167], [89.0167, 36.0333], [91.9167, 32.8667], [97, 32.1], [98.5833, 31.8167], [101.7, 32.9167], [103.8833, 33.5833], [105.8167, 32.45], [107.4, 32.2333], [109.5167, 31.8667], [109.4, 29.5167], [109.3833, 28.7833], [109.3167, 26.5833], [107.65, 25.7], [105.8, 24.65], [105.5417, 23.1958], [81.6217, 30.4417]],
      "text": "昆明飞行情报区 Kunming FIR"
    };
    v0[73] = v1;
    v1 = {
      "coordinates": [[105.2283, 41.7419], [105.9167, 40.7167], [107.002, 40.3118], [108.5, 39.4333], [109.6833, 38.7333], [110.6, 38.3667], [110.7333, 37.4667], [110.3, 35.5333], [110.25, 34.5333], [110.4833, 34.0833], [110.8667, 33.5333], [109.5167, 31.8667], [107.4, 32.2333], [105.8167, 32.45], [103.8833, 33.5833], [101.7, 32.9167], [98.5833, 31.8167], [97, 32.1], [91.9167, 32.8667], [89.0167, 36.0333], [87.3833, 36.4167], [90.2167, 38.35], [95.1333, 41.8], [96.3357, 42.9167], [105.2283, 41.7419]],
      "text": "兰州飞行情报区 Lanzhou FIR"
    };
    v0[74] = v1;
    v1 = {
      "coordinates": [[108.05, 20.5], [111.5, 20.5], [111.5, 19.5], [114, 16.6667], [114, 14.5], [112, 14.5], [107.6759, 18.3413], [107.1872, 19.2678], [107.9278, 19.9589], [108.05, 20.5]],
      "text": "三亚飞行情报区 Sanya FIR"
    };
    v0[75] = v1;
    v1 = {
      "coordinates": [[115.9333, 30.0833], [115.8133, 32.9083], [115.9083, 34.5167], [115.45, 35.2417], [115.4, 36.6667], [117.5, 37.485], [119.55, 38.1167], [120, 38.25], [123, 38.25], [124, 38], [124, 29], [121.4467, 26.4847], [120, 25], [117.5, 23], [117.5, 23.5], [117.1833, 23.7], [116.7, 24.3667], [115.4133, 24.673], [115.4167, 25.0917], [114.8707, 25.7667], [114.1167, 26.05], [113.95, 26.7], [114.5667, 29.0333], [115.9333, 30.0833]],
      "text": "上海飞行情报区 Shanghai FIR"
    };
    v0[76] = v1;
    v1 = {
      "coordinates": [[124.1683, 39.8281], [124, 38], [123, 38.25], [120, 38.25], [119.8667, 39.5], [119.35, 39.9], [118.0833, 42.25], [117.5167, 43.245], [115.3547, 45.3881], [124.1683, 39.8281]],
      "text": "沈阳飞行情报区 Shenyang FIR"
    };
    v0[77] = v1;
    v0[78] = {
      "coordinates": [[117.5, 21], [121.5, 21], [124, 23.5], [124, 29], [117.5, 29], [117.5, 21]],
      "text": "台北飞行情报区 Taipei FIR"
    };
    v0[79] = {
      "coordinates": [[96.3357, 42.9167], [95.1333, 41.8], [90.2167, 38.35], [87.3833, 36.4167], [84.053, 32.3011], [81.6217, 30.4417], [96.3357, 42.9167]],
      "text": "乌鲁木齐飞行情报区 Urumqi FIR"
    };
    v0[80] = {
      "coordinates": [[109.5167, 31.9], [110.8667, 33.5333], [110.4833, 34.0833], [110.25, 34.5333], [113.8097, 36.0667], [114.5, 36.3167], [115.4, 36.6667], [115.45, 35.2417], [115.9083, 34.5167], [115.8133, 32.9083], [115.9333, 30.0833], [114.5667, 29.0333], [113.1183, 29.3833], [109.4, 29.5167], [109.5167, 31.9]],
      "text": "武汉飞行情报区 Wuhan FIR"
    };
    this.restrictedAreas = v0;
    this.updateRestrictedAreas();
  }
  calculatePolygonCenter(p0) {
    let v5;
    let v3 = 0;
    let v4 = 0;
    for (v5 = 0; v5 < p0.length; v5 += 1) {
      v3 += p0[v5][1];
      v4 += p0[v5][0];
    }
    return {
      "latitude": v3 / p0.length,
      "longitude": v4 / p0.length
    };
  }
  updateRestrictedAreas() {
    let local_1_0 = this;
    if (!local_1_0.mapController) {
      console.warn(local_1_0.TAG, "Map controller is not ready");
      return;
    }
    local_1_0.restrictedAreaPolygons.forEach(function (p0, p1) {
      p0.remove();
    });
    local_1_0.restrictedAreaPolygons.clear();
    local_1_0.restrictedAreaAnnotations.forEach(function (p0, p1) {
      p0.remove();
    });
    local_1_0.restrictedAreaAnnotations.clear();
    local_1_0.restrictedAnnotationIdToArea.clear();
    local_1_0.firAreaPolygons.forEach(function (p0, p1) {
      p0.remove();
    });
    local_1_0.firAreaPolygons.clear();
    local_1_0.firAreaAnnotations.forEach(function (p0, p1) {
      p0.remove();
    });
    local_1_0.firAreaAnnotations.clear();
    local_1_0.firAnnotationIdToArea.clear();
    if (local_1_0.showRestrictedAreas) {
      local_1_0.restrictedAreas.forEach(function (p0) {
        let v0 /*mapCommon*/, v4, acc;
        let local_2_0 = p0;
        if (!local_2_0.text.includes("FIR")) {
          v0 = 872391936;
          v4 = 4278190080;
          if (local_2_0.text.includes("防空识别区")) {
            v4 = 4278215680;
            v0 = 865136272;
          } else if (local_2_0.text.includes("靶场")) {
            v4 = 4283105410;
            v0 = 864026752;
          } else if (local_2_0.text.includes("限制")) {
            v4 = 4289014314;
          } else {
            v0 = 872349696;
          }
          acc = {
            "points": local_2_0.coordinates.map(function (p0) {
              return {
                "latitude": p0[1],
                "longitude": p0[0]
              };
            }),
            "clickable": false,
            "fillColor": v0,
            "geodesic": false,
            "strokeColor": v4,
            "jointType": mapCommon.JointType.DEFAULT,
            "strokeWidth": 2,
            "visible": true,
            "zIndex": 5
          };
          acc = local_1_0.mapController.addPolygon(acc);
          acc = acc.then(function (p0) {
            let acc;
            local_1_0.restrictedAreaPolygons.set(local_2_0.text, p0);
            console.info(local_1_0.TAG, "Added restricted area: " + local_2_0.text + "");
            acc = {
              "position": local_1_0.calculatePolygonCenter(local_2_0.coordinates),
              "titles": [{
                "content": local_2_0.text,
                "color": 4278190080,
                "fontSize": 14,
                "strokeColor": 4294967295,
                "strokeWidth": 2
              }],
              "icon": "",
              "showIcon": false,
              "anchorU": 0.5,
              "anchorV": 0.5,
              "visible": true,
              "zIndex": 11
            };
            acc = local_1_0.mapController.addPointAnnotation(acc).then(function (p0) {
              local_1_0.restrictedAreaAnnotations.set(local_2_0.text, p0);
              local_1_0.restrictedAnnotationIdToArea.set(p0.getId(), local_2_0.text);
              console.info(local_1_0.TAG, "Added annotation for restricted area: " + local_2_0.text + "");
            });
            acc.catch(function (p0) {
              console.error(local_1_0.TAG, "Failed to add annotation for " + local_2_0.text + ": " + p0.message + "");
            });
          });
          acc.catch(function (p0) {
            console.error(local_1_0.TAG, "Failed to add restricted area " + local_2_0.text + ": " + p0.message + "");
          });
        }
      });
    }
    if (local_1_0.showFIRAreas) {
      local_1_0.restrictedAreas.filter(function (p0) {
        return p0.text.includes("FIR");
      }).forEach(function (p0) {
        let acc;
        let local_2_0 = p0;
        acc = {
          "points": local_2_0.coordinates.map(function (p0) {
            return {
              "latitude": p0[1],
              "longitude": p0[0]
            };
          }),
          "clickable": false,
          "fillColor": 0,
          "geodesic": false,
          "strokeColor": 4282811060,
          "jointType": mapCommon.JointType.DEFAULT,
          "strokeWidth": 2,
          "visible": true,
          "zIndex": 5
        };
        acc = local_1_0.mapController.addPolygon(acc);
        acc = acc.then(function (p0) {
          let acc;
          local_1_0.firAreaPolygons.set(local_2_0.text, p0);
          console.info(local_1_0.TAG, "Added FIR area: " + local_2_0.text + "");
          acc = {
            "position": local_1_0.calculatePolygonCenter(local_2_0.coordinates),
            "titles": [{
              "content": local_2_0.text,
              "color": 4278190080,
              "fontSize": 14,
              "strokeColor": 4294967295,
              "strokeWidth": 2
            }],
            "icon": "",
            "showIcon": false,
            "anchorU": 0.5,
            "anchorV": 0.5,
            "visible": true,
            "zIndex": 11
          };
          acc = local_1_0.mapController.addPointAnnotation(acc).then(function (p0) {
            local_1_0.firAreaAnnotations.set(local_2_0.text, p0);
            local_1_0.firAnnotationIdToArea.set(p0.getId(), local_2_0.text);
            console.info(local_1_0.TAG, "Added annotation for FIR area: " + local_2_0.text + "");
          });
          acc.catch(function (p0) {
            console.error(local_1_0.TAG, "Failed to add annotation for " + local_2_0.text + ": " + p0.message + "");
          });
        });
        acc.catch(function (p0) {
          console.error(local_1_0.TAG, "Failed to add FIR area " + local_2_0.text + ": " + p0.message + "");
        });
      });
    }
    return;
  }
  loadAirportData() {
    this.airportData = [{
      "icao": "ZBAA",
      "iata": "PEK",
      "name": "北京首都国际机场",
      "latitude": 40.0801,
      "longitude": 116.5846
    }, {
      "icao": "ZBAD",
      "iata": "PKX",
      "name": "北京大兴国际机场",
      "latitude": 39.5099,
      "longitude": 116.4109
    }, {
      "icao": "ZSPD",
      "iata": "PVG",
      "name": "上海浦东国际机场",
      "latitude": 31.1434,
      "longitude": 121.8052
    }, {
      "icao": "ZSSS",
      "iata": "SHA",
      "name": "上海虹桥国际机场",
      "latitude": 31.1979,
      "longitude": 121.3363
    }, {
      "icao": "ZGGG",
      "iata": "CAN",
      "name": "广州白云国际机场",
      "latitude": 23.3925,
      "longitude": 113.2991
    }, {
      "icao": "ZUUU",
      "iata": "CTU",
      "name": "成都双流国际机场",
      "latitude": 30.5785,
      "longitude": 103.9471
    }, {
      "icao": "ZUTF",
      "iata": "TFU",
      "name": "成都天府国际机场",
      "latitude": 30.3181,
      "longitude": 104.4419
    }, {
      "icao": "ZGSZ",
      "iata": "SZX",
      "name": "深圳宝安国际机场",
      "latitude": 22.6392,
      "longitude": 113.8107
    }, {
      "icao": "ZUCK",
      "iata": "CKG",
      "name": "重庆江北国际机场",
      "latitude": 29.7192,
      "longitude": 106.6417
    }, {
      "icao": "ZPPP",
      "iata": "KMG",
      "name": "昆明长水国际机场",
      "latitude": 24.9924,
      "longitude": 102.7435
    }, {
      "icao": "ZLXY",
      "iata": "XIY",
      "name": "西安咸阳国际机场",
      "latitude": 34.4471,
      "longitude": 108.7516
    }, {
      "icao": "ZSHC",
      "iata": "HGH",
      "name": "杭州萧山国际机场",
      "latitude": 30.2295,
      "longitude": 120.4345
    }, {
      "icao": "ZSAM",
      "iata": "XMN",
      "name": "厦门高崎国际机场",
      "latitude": 24.544,
      "longitude": 118.1278
    }, {
      "icao": "ZHHH",
      "iata": "WUH",
      "name": "武汉天河国际机场",
      "latitude": 30.7838,
      "longitude": 114.2081
    }, {
      "icao": "ZGHA",
      "iata": "CSX",
      "name": "长沙黄花国际机场",
      "latitude": 28.1892,
      "longitude": 113.2196
    }, {
      "icao": "ZHCC",
      "iata": "CGO",
      "name": "郑州新郑国际机场",
      "latitude": 34.5197,
      "longitude": 113.8409
    }, {
      "icao": "ZWWW",
      "iata": "URC",
      "name": "乌鲁木齐天山国际机场",
      "latitude": 43.9071,
      "longitude": 87.4742
    }, {
      "icao": "ZBER",
      "iata": "ERL",
      "name": "二连浩特赛乌苏国际机场",
      "latitude": 43.4225,
      "longitude": 112.0967
    }, {
      "icao": "ZYTL",
      "iata": "DLC",
      "name": "大连周水子国际机场",
      "latitude": 38.9657,
      "longitude": 121.5386
    }, {
      "icao": "ZYTX",
      "iata": "SHE",
      "name": "沈阳桃仙国际机场",
      "latitude": 41.6391,
      "longitude": 123.4834
    }, {
      "icao": "ZSCN",
      "iata": "KHN",
      "name": "南昌昌北国际机场",
      "latitude": 28.8649,
      "longitude": 115.9006
    }, {
      "icao": "ZSNB",
      "iata": "NGB",
      "name": "宁波栎社国际机场",
      "latitude": 29.8267,
      "longitude": 121.4619
    }, {
      "icao": "ZSFZ",
      "iata": "FOC",
      "name": "福州长乐国际机场",
      "latitude": 25.9351,
      "longitude": 119.6633
    }, {
      "icao": "ZSWZ",
      "iata": "WNZ",
      "name": "温州龙湾国际机场",
      "latitude": 27.9122,
      "longitude": 120.8523
    }, {
      "icao": "ZJHK",
      "iata": "HAK",
      "name": "海口美兰国际机场",
      "latitude": 19.9389,
      "longitude": 110.4625
    }, {
      "icao": "ZGSD",
      "iata": "SYX",
      "name": "三亚凤凰国际机场",
      "latitude": 18.3029,
      "longitude": 109.4123
    }, {
      "icao": "ZLIC",
      "iata": "INC",
      "name": "银川河东国际机场",
      "latitude": 38.4819,
      "longitude": 106.0092
    }, {
      "icao": "VHHH",
      "iata": "HKG",
      "name": "香港国际机场",
      "latitude": 22.3089,
      "longitude": 113.9147
    }, {
      "icao": "VMMC",
      "iata": "MFM",
      "name": "澳门国际机场",
      "latitude": 22.1493,
      "longitude": 113.5915
    }, {
      "icao": "RCSS",
      "iata": "TPE",
      "name": "台北松山机场",
      "latitude": 25.0777,
      "longitude": 121.2328
    }, {
      "icao": "RCTP",
      "iata": "TAO",
      "name": "台北桃园国际机场",
      "latitude": 25.0797,
      "longitude": 121.2342
    }, {
      "icao": "ZGOW",
      "iata": "SWA",
      "name": "揭阳潮汕国际机场",
      "latitude": 23.4253,
      "longitude": 116.7621
    }, {
      "icao": "ZSNJ",
      "iata": "NKG",
      "name": "南京禄口国际机场",
      "latitude": 31.742,
      "longitude": 118.862
    }, {
      "icao": "ZSYT",
      "iata": "YNT",
      "name": "烟台蓬莱国际机场",
      "latitude": 37.4017,
      "longitude": 121.3717
    }, {
      "icao": "ZSQD",
      "iata": "TAO",
      "name": "青岛胶东国际机场",
      "latitude": 36.2661,
      "longitude": 120.3744
    }, {
      "icao": "ZSYN",
      "iata": "YNJ",
      "name": "延吉朝阳川国际机场",
      "latitude": 42.8828,
      "longitude": 129.4515
    }, {
      "icao": "ZULS",
      "iata": "LXA",
      "name": "拉萨贡嘎国际机场",
      "latitude": 29.2978,
      "longitude": 90.9119
    }];
    this.updateAirportMarkers();
  }
  getColorByAltitude(p0) {
    if (p0 === undefined) {
      return 4278255360;
    }
    if (p0 < 10000) {
      return 4294901760;
    }
    if (p0 < 20000) {
      return 4294967040;
    }
    return 4278190335;
  }
  isSpecialSquawk(p0) {
    return p0 === "7500" || p0 === "7600" || p0 === "7700";
  }
  getColorBySquawk(p0) {
    switch (p0) {
      case "7500":
        return 4294901760;
      case "7600":
        return 4278190335;
      case "7700":
        return 4294967040;
      default:
        return 4294901760;
    }
  }
  updateATCCircles() {
    let local_1_0, local_1_1;
    let local_1_2 = this;
    if (!local_1_2.mapController) {
      console.warn(local_1_2.TAG, "Map controller is not ready");
      return;
    }
    try {
      local_1_0 = new Set();
      local_1_2.onlineData.forEach(function (p0) {
        if (p0.type === "ATC") {
          local_1_0.add(p0.cid);
        }
      });
      local_1_1 = [];
      local_1_2.atcControlCircles.forEach(function (p0, p1) {
        if (!local_1_0.has(p1)) {
          local_1_1.push(p1);
        }
      });
      local_1_1.forEach(function (p0) {
        let v0 = local_1_2.atcControlCircles.get(p0);
        if (v0) {
          v0.remove();
        }
        local_1_2.atcControlCircles.delete(p0);
      });
      local_1_2.onlineData.forEach(async function (p0) {
        let acc;
        if (p0.type === "ATC") {
          if (!local_1_2.atcControlCircles.has(p0.cid)) {
            acc = {
              "center": {
                "latitude": p0.latitude,
                "longitude": p0.longitude
              },
              "radius": 300000,
              "clickable": false,
              "fillColor": 855638271,
              "strokeColor": 4278190335,
              "strokeWidth": 2,
              "visible": true,
              "zIndex": 1
            };
            try {
              local_1_2.atcControlCircles.set(p0.cid, await local_1_2.mapController.addCircle(acc));
              console.info(local_1_2.TAG, "Added control circle for ATC " + p0.callsign + "");
            } catch (catchAcc) {
              console.error(local_1_2.TAG, "Failed to add control circle for ATC " + p0.callsign + ": " + catchAcc + "");
            }
          }
        }
        return undefined;
      });
    } catch (catchAcc) {
      console.error(local_1_2.TAG, "Exception in updateATCCircles: " + catchAcc + "");
    }
    return;
  }
  updateSpecialSquawkCircles() {
    let local_1_0, local_1_1;
    let local_1_2 = this;
    if (!local_1_2.mapController) {
      console.warn(local_1_2.TAG, "Map controller is not ready");
      return;
    }
    local_1_0 = new Set();
    local_1_2.onlineData.forEach(function (p0) {
      if (p0.type === "PILOT" && local_1_2.isSpecialSquawk(p0.squawk)) {
        local_1_0.add(p0.cid);
      }
    });
    local_1_1 = [];
    local_1_2.specialSquawkCircles.forEach(function (p0, p1) {
      if (!local_1_0.has(p1)) {
        local_1_1.push(p1);
      }
    });
    local_1_1.forEach(function (p0) {
      let v0 = local_1_2.specialSquawkCircles.get(p0);
      if (v0) {
        v0.remove();
      }
      local_1_2.specialSquawkCircles.delete(p0);
    });
    local_1_2.onlineData.forEach(async function (p0) {
      let v4;
      if (p0.type === "PILOT" && (v4 = local_1_2.isSpecialSquawk, local_1_2.isSpecialSquawk(p0.squawk))) {
        try {
          if (local_1_2.specialSquawkCircles.has(p0.cid)) {
            v4 = local_1_2.specialSquawkCircles.get(p0.cid);
            if (v4) {
              v4.remove();
            }
            local_1_2.specialSquawkCircles.delete(p0.cid);
          }
          local_1_2.specialSquawkCircles.set(p0.cid, await local_1_2.mapController.addCircle({
            "center": {
              "latitude": p0.latitude,
              "longitude": p0.longitude
            },
            "radius": 10000,
            "clickable": false,
            "fillColor": local_1_2.getColorBySquawk(p0.squawk) & 872415231,
            "strokeColor": local_1_2.getColorBySquawk(p0.squawk),
            "strokeWidth": 3,
            "visible": true,
            "zIndex": 5
          }));
          console.info(local_1_2.TAG, "Added circle for pilot " + p0.callsign + " with squawk " + p0.squawk + "");
        } catch (catchAcc) {
          console.error(local_1_2.TAG, "Failed to add circle for " + p0.callsign + ": " + catchAcc + "");
        }
      }
      return undefined;
    });
    return;
  }
  updateMapMarkers() {
    let local_1_0 = this;
    if (!local_1_0.mapController) {
      console.warn(local_1_0.TAG, "Map controller is not ready");
      return;
    }
    local_1_0.markerIdToPilot.clear();
    local_1_0.pilotMarkers.forEach(function (p0, p1) {
      p0.remove();
    });
    local_1_0.pilotMarkers.clear();
    local_1_0.pointAnnotations.forEach(function (p0, p1) {
      p0.remove();
    });
    local_1_0.pointAnnotations.clear();
    local_1_0.onlineData.forEach(function (p0) {
      let v0, v1, acc;
      let local_2_0 = p0;
      v0 = local_2_0.type === "ATC" ? {
        "id": 16777343,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      } : {
        "id": 16777363,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      };
      v1 = 0;
      acc = local_1_0.mapController.addPointAnnotation({
        "position": {
          "latitude": local_2_0.latitude,
          "longitude": local_2_0.longitude
        },
        "titles": [{
          "content": local_2_0.callsign,
          "color": 4278190080,
          "fontSize": 12,
          "strokeColor": 4294967295,
          "strokeWidth": 2
        }],
        "icon": "",
        "showIcon": false,
        "anchorU": 0.5,
        "anchorV": -1,
        "visible": true,
        "zIndex": 10
      }).then(function (p0) {
        local_1_0.pointAnnotations.set(local_2_0.cid, p0);
        console.info(local_1_0.TAG, "Added point annotation for " + local_2_0.callsign + "");
      });
      acc.catch(function (p0) {
        console.error(local_1_0.TAG, "Failed to add point annotation: " + p0.message + "");
      });
      acc = {
        "position": {
          "latitude": local_2_0.latitude,
          "longitude": local_2_0.longitude
        },
        "icon": v0,
        "anchorU": 0.5,
        "anchorV": 0.5,
        "rotation": null,
        "flat": true,
        "visible": true,
        "title": null,
        "clickable": true
      };
      if (local_2_0.type === "PILOT" && local_2_0.heading) {
        v1 = local_2_0.heading;
      }
      acc.rotation = v1;
      acc.title = "" + local_2_0.callsign + "\nCID: " + local_2_0.cid + "";
      acc = local_1_0.mapController.addMarker(acc).then(function (p0) {
        local_1_0.markerIdToPilot.set(p0.getId(), local_2_0);
        if (local_2_0.type === "PILOT") {
          local_1_0.pilotMarkers.set(local_2_0.cid, p0);
        }
        console.info(local_1_0.TAG, "Added " + local_2_0.type + " marker for " + local_2_0.callsign + "");
      });
      acc.catch(function (p0) {
        console.error(local_1_0.TAG, "Failed to add marker: " + p0.message + "");
      });
    });
    local_1_0.updateATCCircles();
    return;
  }
  updateAirportMarkers() {
    let local_1_0 = this;
    if (!local_1_0.mapController) {
      console.warn(local_1_0.TAG, "Map controller is not ready");
      return;
    }
    local_1_0.airportMarkers.forEach(function (p0, p1) {
      p0.remove();
    });
    local_1_0.airportMarkers.clear();
    local_1_0.markerIdToAirport.clear();
    local_1_0.airportData.forEach(function (p0) {
      let acc;
      let local_2_0 = p0;
      acc = {
        "position": {
          "latitude": local_2_0.latitude,
          "longitude": local_2_0.longitude
        },
        "icon": {
          "id": 16777339,
          "type": 20000,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "anchorU": 0.5,
        "anchorV": 1,
        "visible": true,
        "title": "" + local_2_0.name + "\n" + local_2_0.icao + "",
        "clickable": true,
        "collisionRule": mapCommon.CollisionRule.ALL,
        "annotationPosition": mapCommon.TextPosition.BOTTOM,
        "annotations": [{
          "content": "" + local_2_0.icao + "/" + local_2_0.iata + "",
          "fontStyle": 1,
          "fontSize": 12,
          "color": 4278190080,
          "strokeColor": 4294967295,
          "strokeWidth": 2
        }]
      };
      acc = local_1_0.mapController.addMarker(acc).then(function (p0) {
        local_1_0.markerIdToAirport.set(p0.getId(), local_2_0);
        local_1_0.airportMarkers.set(local_2_0.icao, p0);
        console.info(local_1_0.TAG, "Added airport marker for " + local_2_0.name + " (" + local_2_0.icao + ")");
        p0.setAnnotationVisible(true);
      });
      acc.catch(function (p0) {
        console.error(local_1_0.TAG, "Failed to add airport marker: " + p0.message + "");
      });
    });
    return;
  }
  updatePilotTraces() {
    let local_1_0, local_1_1;
    let local_1_2 = this;
    if (!local_1_2.mapController) {
      console.warn(local_1_2.TAG, "Map controller is not ready");
      return;
    }
    local_1_0 = new Set();
    local_1_2.onlineData.forEach(function (p0) {
      if (p0.type === "PILOT") {
        local_1_0.add(p0.cid);
      }
    });
    local_1_1 = [];
    local_1_2.pilotPolylines.forEach(function (p0, p1) {
      if (!local_1_0.has(p1)) {
        local_1_1.push(p1);
      }
    });
    local_1_1.forEach(function (p0) {
      !local_1_2.pilotPolylines.get(p0);
      local_1_2.pilotPolylines.delete(p0);
      local_1_2.pilotTrackHistory.delete(p0);
    });
    local_1_2.onlineData.forEach(async function (p0) {
      let v0, v3, v5, v6 /*mapCommon*/;
      if (p0.type === "PILOT") {
        v3 = local_1_2.pilotTrackHistory.get(p0.cid) || [];
        v5 = v3.length > 0 ? v3[v3.length - 1] : null;
        if (!v5 || Math.abs(v5.position.latitude - p0.latitude) >= 0.0001 || Math.abs(v5.position.longitude - p0.longitude) >= 0.0001) {
          v3.push({
            "position": {
              "latitude": p0.latitude,
              "longitude": p0.longitude
            },
            "altitude": p0.altitude
          });
          if (v3.length > 100) {
            v3.shift();
          }
          local_1_2.pilotTrackHistory.set(p0.cid, v3);
        }
        if (v3.length > 1) {
          try {
            if (local_1_2.pilotPolylines.has(p0.cid)) {
              local_1_2.pilotPolylines.get(p0.cid);
              local_1_2.pilotPolylines.delete(p0.cid);
            }
            v6 = v3.map(function (p0) {
              return p0.position;
            });
            v3 = v3.map(function (p0) {
              return local_1_2.getColorByAltitude(p0.altitude);
            });
            v0 = await local_1_2.mapController.addPolyline({
              "points": v6,
              "clickable": false,
              "jointType": mapCommon.JointType.DEFAULT,
              "width": 8,
              "colors": v3,
              "gradient": true,
              "zIndex": 3
            });
            local_1_2.pilotPolylines.set(p0.cid, v0);
            console.info(local_1_2.TAG, "Added polyline for pilot " + p0.callsign + "");
          } catch (catchAcc) {
            console.error(local_1_2.TAG, "Failed to add polyline for " + p0.callsign + ": " + catchAcc + "");
          }
        }
      }
      return undefined;
    });
    return;
  }
  calculateAirportArrivalCounts() {
    let local_1_0 = this;
    local_1_0.airportArrivalCounts.clear();
    local_1_0.onlineData.forEach(function (p0) {
      let v1, acc;
      if (p0.type === "PILOT" && p0.destinationAirport) {
        v1 = p0.destinationAirport.toUpperCase();
        acc = local_1_0.airportArrivalCounts.get(v1);
        local_1_0.airportArrivalCounts.set(v1, (acc || 0) + 1);
      }
    });
  }
  async copyToClipboard(p0) {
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
      hilog.info(65280, this.TAG, "Succeeded in setting UnifiedData.");
    } catch (catchAcc) {
      hilog.error(65280, this.TAG, "Failed to set UnifiedData. Cause: " + catchAcc.message);
    }
    return undefined;
  }
  onPageShow() {
    this.onShown();
    if (this.mapController) {
      this.mapController.show();
    }
  }
  onPageHide() {
    this.onHidden();
    if (this.mapController) {
      this.mapController.hide();
    }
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
  OnlineStatusDisplay(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width(110);
      Column.backgroundBlurStyle(BlurStyle.Thin);
      Column.borderRadius(8);
      Column.padding({
        "left": 6,
        "right": 6,
        "top": 6,
        "bottom": 6
      });
      Column.position({
        "x": "100%",
        "y": "100%"
      });
      Column.translate({
        "x": -120,
        "y": -55
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.padding({
        "left": 6,
        "right": 6,
        "top": 3,
        "bottom": 3
      });
      Column.borderRadius(4);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.alignItems(VerticalAlign.Center);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Image.create("resources/base/media/pilot_icon.png");
      Image.width(10);
      Image.height(10);
      Image.margin({
        "right": 2
      });
    }, Image);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("飞行员");
      Text.fontSize(8);
      Text.fontColor("#ffffff");
      Text.opacity(0.8);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("" + local_1_0.pilotCount + "");
      Text.fontSize(10);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#ffffff");
      Text.margin({
        "top": 0
      });
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.padding({
        "left": 6,
        "right": 6,
        "top": 3,
        "bottom": 3
      });
      Column.borderRadius(4);
      Column.margin({
        "left": 4
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.alignItems(VerticalAlign.Center);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Image.create("resources/base/media/atc_icon.png");
      Image.width(10);
      Image.height(10);
      Image.margin({
        "right": 2
      });
    }, Image);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("管制员");
      Text.fontSize(8);
      Text.fontColor("#ffffff");
      Text.opacity(0.8);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("" + local_1_0.atcCount + "");
      Text.fontSize(10);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#ffffff");
      Text.margin({
        "top": 0
      });
    }, Text);
    Text.pop();
    Column.pop();
    Row.pop();
    Column.pop();
  }
  SettingsSheetBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 20
      });
      Column.padding(20);
      Column.width("100%");
      Column.backgroundColor({
        "id": 16777257,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("地图设置");
      Text.fontSize(20);
      Text.fontWeight(FontWeight.Bold);
      Text.margin({
        "bottom": 10
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("深色模式");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Medium);
      Text.width("100%");
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 5
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_0.forEachUpdateFunction(p0, [{
        "label": "自动（跟随系统）",
        "value": mapCommon.DayNightMode.AUTO
      }, {
        "label": "日间模式",
        "value": mapCommon.DayNightMode.DAY
      }, {
        "label": "夜间模式",
        "value": mapCommon.DayNightMode.NIGHT
      }], function (p0) {
        let local_2_0 = p0;
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Row.create();
          Row.width("100%");
          Row.padding(10);
          Row.backgroundColor(local_1_0.darkMode === local_2_0.value ? {
            "id": 16777259,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          } : {
            "id": 16777258,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          });
          Row.borderRadius(8);
        }, Row);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Text.create(local_2_0.label);
          Text.fontSize(14);
          Text.layoutWeight(1);
          Text.textAlign(TextAlign.Start);
        }, Text);
        Text.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Toggle.create({
            "type": ToggleType.Switch,
            "isOn": local_1_0.darkMode === local_2_0.value
          });
          Toggle.onChange(function (p0) {
            if (p0 && (local_1_0.darkMode = local_2_0.value, local_1_0.mapController)) {
              local_1_0.mapController.setDayNightMode(local_2_0.value);
            }
          });
          Toggle.systemMaterial(new uiMaterial.Material());
        }, Toggle);
        Toggle.pop();
        Row.pop();
      });
    }, ForEach);
    ForEach.pop();
    Column.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("地图类型");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Medium);
      Text.width("100%");
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 5
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_0.forEachUpdateFunction(p0, [{
        "label": "标准地图",
        "value": mapCommon.MapType.STANDARD
      }, {
        "label": "卫星地图",
        "value": mapCommon.MapType.SATELLITE
      }, {
        "label": "混合地图",
        "value": mapCommon.MapType.HYBRID
      }, {
        "label": "地形地图",
        "value": mapCommon.MapType.TERRAIN
      }, {
        "label": "空地图",
        "value": mapCommon.MapType.NONE
      }], function (p0) {
        let local_2_0 = p0;
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Row.create();
          Row.width("100%");
          Row.padding(10);
          Row.backgroundColor(local_1_0.currentMapType === local_2_0.value ? {
            "id": 16777259,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          } : {
            "id": 16777258,
            "type": 10001,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          });
          Row.borderRadius(8);
        }, Row);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Text.create(local_2_0.label);
          Text.fontSize(14);
          Text.layoutWeight(1);
          Text.textAlign(TextAlign.Start);
        }, Text);
        Text.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Toggle.create({
            "type": ToggleType.Switch,
            "isOn": local_1_0.currentMapType === local_2_0.value
          });
          Toggle.onChange(function (p0) {
            if (p0 && (local_1_0.currentMapType = local_2_0.value, local_1_0.mapController)) {
              local_1_0.mapController.setMapType(local_2_0.value);
            }
          });
          Toggle.systemMaterial(new uiMaterial.Material());
        }, Toggle);
        Toggle.pop();
        Row.pop();
      });
    }, ForEach);
    ForEach.pop();
    Column.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("3D地球");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Medium);
      Text.width("100%");
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.padding(10);
      Row.backgroundColor({
        "id": 16777258,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Row.borderRadius(8);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("启用3D地球视图");
      Text.fontSize(14);
      Text.layoutWeight(1);
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Toggle.create({
        "type": ToggleType.Switch,
        "isOn": local_1_0.is3DEnabledEarth
      });
      Toggle.onChange(function (p0) {
        local_1_0.is3DEnabledEarth = p0;
        if (local_1_0.mapController) {
          local_1_0.mapController.setSphereEnabled(p0);
        }
      });
      Toggle.systemMaterial(new uiMaterial.Material());
    }, Toggle);
    Toggle.pop();
    Row.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("情报区域");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Medium);
      Text.width("100%");
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.padding(10);
      Row.backgroundColor({
        "id": 16777258,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Row.borderRadius(8);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("显示情报区域");
      Text.fontSize(14);
      Text.layoutWeight(1);
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Toggle.create({
        "type": ToggleType.Switch,
        "isOn": local_1_0.showFIRAreas
      });
      Toggle.onChange(function (p0) {
        local_1_0.showFIRAreas = p0;
        local_1_0.updateRestrictedAreas();
      });
      Toggle.systemMaterial(new uiMaterial.Material());
    }, Toggle);
    Toggle.pop();
    Row.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("限制区域");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Medium);
      Text.width("100%");
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.padding(10);
      Row.backgroundColor({
        "id": 16777258,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Row.borderRadius(8);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("显示限制区域");
      Text.fontSize(14);
      Text.layoutWeight(1);
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Toggle.create({
        "type": ToggleType.Switch,
        "isOn": local_1_0.showRestrictedAreas
      });
      Toggle.onChange(function (p0) {
        local_1_0.showRestrictedAreas = p0;
        local_1_0.updateRestrictedAreas();
      });
      Toggle.systemMaterial(new uiMaterial.Material());
    }, Toggle);
    Toggle.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("本应用任何数据信息均不可用于现实飞行，本应用不为产生的任何后果负责");
      Text.fontSize(12);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.padding({
        "left": 10,
        "right": 10,
        "top": 5,
        "bottom": 10
      });
      Text.width("100%");
      Text.textAlign(TextAlign.Center);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("标准地图审图号：GS（2024）1955号\n卫星地图审图号：GS（2025）2036号\n送审单位：华为软件技术有限公司");
      Text.fontSize(12);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.padding({
        "left": 10,
        "right": 10,
        "top": 5,
        "bottom": 10
      });
      Text.width("100%");
      Text.textAlign(TextAlign.Center);
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("关闭");
      Button.width("100%");
      Button.height(40);
      Button.backgroundColor("#007AFF");
      Button.fontColor("#ffffff");
      Button.onClick(function () {
        local_1_0.isSettingsSheetShow = false;
      });
    }, Button);
    Button.pop();
    Column.pop();
  }
  getAirlineIcon(p0) {
    let v1;
    if (p0.length >= 3) {
      try {
        v1 = {
          "id": undefined,
          "type": null,
          "params": null,
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        };
        v1.__defineGetter__("id", function () {
          return typeof globalThis.__getResourceId__ === "function" ? __getResourceId__(this) : -1;
        });
        v1.type = -1;
        v1.params = ["app.media." + p0.substring(0, 3).toUpperCase() + ""];
        return v1;
      } catch (catchAcc) {
        console.info(this.TAG, "Airline icon for " + p0.substring(0, 3).toUpperCase() + " not found, using default icon");
      }
    }
    return {
      "id": 16777363,
      "type": 20000,
      "params": [],
      "bundleName": "com.example.ldpflyefb",
      "moduleName": "entry"
    };
  }
  PilotDetailSheet(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.selectedPilot) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          let v0, acc;
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.height("100%");
            Column.backgroundColor({
              "id": 16777257,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.padding({
              "left": 20,
              "right": 20,
              "top": 15,
              "bottom": 15
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Image.create(local_1_0.getAirlineIcon((local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.callsign) || ""));
            Image.width(48);
            Image.height(48);
            Image.onComplete(function (p0) {
              if (p0 && p0.loadingStatus === 1) {
                console.info(local_1_0.TAG, "Failed to load airline icon for " + (local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.callsign) + "");
              }
            });
          }, Image);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.layoutWeight(1);
            Column.padding({
              "left": 12
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create((local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.callsign) || "");
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("CID: " + ((local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.cid) || "") + "");
            Text.fontSize(14);
            Text.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          Column.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.align(Alignment.Center);
            Column.padding({
              "bottom": 15
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.width("90%");
            Row.margin({
              "bottom": 5
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.departureAirport) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create((local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.departureAirport) || "");
                  Text.fontSize(14);
                  Text.fontColor("#007AFF");
                  Text.layoutWeight(1);
                  Text.textAlign(TextAlign.Start);
                }, Text);
                Text.pop();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.destinationAirport) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create((local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.destinationAirport) || "");
                  Text.fontSize(14);
                  Text.fontColor("#007AFF");
                  Text.layoutWeight(1);
                  Text.textAlign(TextAlign.End);
                }, Text);
                Text.pop();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Progress.create({
              "value": 50,
              "total": 100,
              "type": ProgressType.Linear
            });
            Progress.style({
              "strokeWidth": 12,
              "enableSmoothEffect": true
            });
            Progress.color("#007AFF");
            Progress.width("90%");
          }, Progress);
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.padding({
              "left": 15,
              "right": 15,
              "top": 15
            });
            Row.height(80);
          }, Row);
          v0 = local_1_0.FlightStatusCard.bind(local_1_0);
          acc = local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.altitude;
          v0("高度", acc ? "" + local_1_0.selectedPilot.altitude + " ft" : "N/A");
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Divider.create();
            Divider.vertical(true);
            Divider.color("#eeeeee");
            Divider.margin({
              "left": 8,
              "right": 8
            });
          }, Divider);
          v0 = local_1_0.FlightStatusCard.bind(local_1_0);
          acc = local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.groundSpeed;
          v0("地速", acc ? "" + local_1_0.selectedPilot.groundSpeed + " kts" : "N/A");
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Divider.create();
            Divider.vertical(true);
            Divider.color("#eeeeee");
            Divider.margin({
              "left": 8,
              "right": 8
            });
          }, Divider);
          v0 = local_1_0.FlightStatusCard.bind(local_1_0);
          v0("应答机", (local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.squawk) || "N/A");
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.backgroundColor({
              "id": 16777258,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Column.borderRadius(12);
            Column.padding({
              "left": 15,
              "right": 15,
              "top": 15
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("航班详情");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Medium);
            Text.alignSelf(ItemAlign.Center);
            Text.padding({
              "bottom": 10
            });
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
            If.create();
            if (local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.aircraftType) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                let v0 = local_1_0.DetailRow.bind(local_1_0);
                v0("机型", (local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.aircraftType) || "");
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.route) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Row.create();
                  Row.width("100%");
                  Row.padding({
                    "top": 8,
                    "bottom": 8
                  });
                }, Row);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("航路:");
                  Text.fontSize(15);
                  Text.fontColor({
                    "id": 125830983,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.width("30%");
                  Text.textAlign(TextAlign.Start);
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create("");
                  Text.fontSize(15);
                  Text.fontColor({
                    "id": 125830982,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Text.layoutWeight(1);
                  Text.textAlign(TextAlign.End);
                }, Text);
                Text.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Button.createWithLabel("复制");
                  Button.width(60);
                  Button.height(30);
                  Button.fontSize(12);
                  Button.backgroundColor("#007AFF");
                  Button.fontColor("#ffffff");
                  Button.borderRadius(4);
                  Button.margin({
                    "left": 10
                  });
                  Button.onClick(function () {
                    local_1_0.copyToClipboard((local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.route) || "");
                  });
                }, Button);
                Button.pop();
                Row.pop();
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Column.create();
                  Column.width("100%");
                  Column.padding({
                    "top": 8,
                    "bottom": 8
                  });
                }, Column);
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Text.create((local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.route) || "");
                  Text.fontSize(14);
                  Text.fontColor("#000000");
                  Text.width("100%");
                  Text.height(100);
                  Text.backgroundColor("#f0f0f0");
                  Text.borderRadius(8);
                  Text.padding(12);
                  Text.textAlign(TextAlign.Start);
                }, Text);
                Text.pop();
                Column.pop();
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
          v0 = local_1_0.DetailRow.bind(local_1_0);
          v0("飞行员", (local_1_0.selectedPilot === null || local_1_0.selectedPilot === undefined ? undefined : local_1_0.selectedPilot.realName) || "N/A");
          Column.pop();
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.padding({
              "left": 15,
              "right": 15,
              "top": 15,
              "bottom": 15
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("关闭");
            Button.layoutWeight(1);
            Button.height(40);
            Button.fontSize(16);
            Button.backgroundColor("#007AFF");
            Button.fontColor("#ffffff");
            Button.onClick(function () {
              local_1_0.showPilotDetail = false;
            });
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
  }
  FlightStatusCard(p0, p1, p2) {
    let local_1_0 = p0;
    let local_1_1 = p1;
    this.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.layoutWeight(1);
      Column.padding(10);
      Column.backgroundColor({
        "id": 16777258,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.borderRadius(8);
    }, Column);
    this.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      Text.fontSize(14);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    this.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_1);
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#90EE90");
      Text.margin({
        "top": 5
      });
    }, Text);
    Text.pop();
    Column.pop();
  }
  DetailRow(p0, p1, p2) {
    let local_1_0 = p0;
    let local_1_1 = p1;
    this.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.padding({
        "top": 8,
        "bottom": 8
      });
    }, Row);
    this.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      Text.fontSize(15);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("30%");
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    this.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_1);
      Text.fontSize(15);
      Text.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.layoutWeight(1);
      Text.textAlign(TextAlign.End);
    }, Text);
    Text.pop();
    Row.pop();
  }
  InfoRow(p0, p1, p2) {
    let local_1_0 = p0;
    let local_1_1 = p1;
    this.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
    }, Row);
    this.observeComponentCreation2(function (p0, p1) {
      Text.create("" + local_1_0 + ":");
      Text.fontSize(14);
      Text.fontWeight(FontWeight.Medium);
      Text.width("30%");
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    this.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_1);
      Text.fontSize(14);
      Text.layoutWeight(1);
      Text.textAlign(TextAlign.Start);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    Row.pop();
  }
  ATCDetailSheet(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.selectedATC) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          let v0, v3;
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.height("100%");
            Column.backgroundColor({
              "id": 16777257,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.padding({
              "left": 20,
              "right": 20,
              "top": 15,
              "bottom": 15
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Image.create({
              "id": 16777343,
              "type": 20000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Image.width(48);
            Image.height(48);
            Image.margin({
              "right": 12
            });
          }, Image);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.layoutWeight(1);
            Column.padding({
              "left": 12
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.selectedATC.callsign);
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("CID: " + local_1_0.selectedATC.cid + "");
            Text.fontSize(14);
            Text.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          Column.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.padding({
              "left": 15,
              "right": 15,
              "top": 15
            });
            Row.height(80);
          }, Row);
          local_1_0.ATCStatusCard.bind(local_1_0)("频率", local_1_0.selectedATC.frequency || "N/A");
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Divider.create();
            Divider.vertical(true);
            Divider.color("#eeeeee");
            Divider.margin({
              "left": 8,
              "right": 8
            });
          }, Divider);
          local_1_0.ATCStatusCard.bind(local_1_0)("类型", "管制员");
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.backgroundColor({
              "id": 16777258,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Column.borderRadius(12);
            Column.padding({
              "left": 15,
              "right": 15,
              "top": 15
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("管制员详情");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Medium);
            Text.alignSelf(ItemAlign.Center);
            Text.padding({
              "bottom": 10
            });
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
          local_1_0.DetailRow.bind(local_1_0)("真实姓名", local_1_0.selectedATC.realName);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.selectedATC.frequency) {
              local_1_0.ifElseBranchUpdateFunction(0, function () {
                local_1_0.DetailRow.bind(local_1_0)("通信频率", local_1_0.selectedATC.frequency);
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
            Column.backgroundColor({
              "id": 16777258,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Column.borderRadius(12);
            Column.padding({
              "left": 15,
              "right": 15,
              "top": 15
            });
            Column.margin({
              "top": 10
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("管制范围");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Medium);
            Text.alignSelf(ItemAlign.Center);
            Text.padding({
              "bottom": 10
            });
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
          v0 = local_1_0.DetailRow.bind(local_1_0);
          v3 = local_1_0.atcControlCircles.get(local_1_0.selectedATC.cid);
          v3 = (v3 == null ? undefined : v3.getRadius()) || 300000;
          v0("管制范围", "" + v3 / 1000 + " km");
          local_1_0.DetailRow.bind(local_1_0)("管制高度", "地面至10000米");
          Column.pop();
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.padding({
              "left": 15,
              "right": 15,
              "top": 15,
              "bottom": 15
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("关闭");
            Button.layoutWeight(1);
            Button.height(40);
            Button.fontSize(16);
            Button.backgroundColor("#007AFF");
            Button.fontColor("#ffffff");
            Button.onClick(function () {
              local_1_0.showATCDetail = false;
            });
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
  }
  AirportDetailSheet(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.selectedAirport) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          let v0, v1, acc;
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.height("100%");
            Column.backgroundColor({
              "id": 16777257,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.padding({
              "left": 20,
              "right": 20,
              "top": 15,
              "bottom": 15
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Image.create({
              "id": 16777339,
              "type": 20000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Image.width(48);
            Image.height(48);
            Image.margin({
              "right": 12
            });
          }, Image);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.layoutWeight(1);
            Column.padding({
              "left": 12
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.selectedAirport.name);
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("ICAO: " + local_1_0.selectedAirport.icao + " | IATA: " + local_1_0.selectedAirport.iata + "");
            Text.fontSize(14);
            Text.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          Column.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.padding({
              "left": 15,
              "right": 15,
              "top": 10
            });
            Row.height(80);
          }, Row);
          local_1_0.AirportOverviewCard.bind(local_1_0)("ICAO", local_1_0.selectedAirport.icao);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Divider.create();
            Divider.vertical(true);
            Divider.color("#eeeeee");
            Divider.margin({
              "left": 8,
              "right": 8
            });
          }, Divider);
          local_1_0.AirportOverviewCard.bind(local_1_0)("IATA", local_1_0.selectedAirport.iata);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Divider.create();
            Divider.vertical(true);
            Divider.color("#eeeeee");
            Divider.margin({
              "left": 8,
              "right": 8
            });
          }, Divider);
          v1 = local_1_0.AirportOverviewCard.bind(local_1_0);
          acc = local_1_0.airportArrivalCounts.get(local_1_0.selectedAirport.icao);
          v0 = (acc || 0).toString();
          v1("到达航班", v0);
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.backgroundColor({
              "id": 16777258,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Column.borderRadius(12);
            Column.padding({
              "left": 15,
              "right": 15,
              "top": 15
            });
            Column.margin({
              "top": 10
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("详细信息");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Medium);
            Text.alignSelf(ItemAlign.Center);
            Text.padding({
              "bottom": 10
            });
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
          local_1_0.DetailRow.bind(local_1_0)("纬度", local_1_0.selectedAirport.latitude.toFixed(4));
          local_1_0.DetailRow.bind(local_1_0)("经度", local_1_0.selectedAirport.longitude.toFixed(4));
          Column.pop();
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.padding({
              "left": 15,
              "right": 15,
              "top": 15,
              "bottom": 15
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("关闭");
            Button.layoutWeight(1);
            Button.height(40);
            Button.fontSize(16);
            Button.backgroundColor("#007AFF");
            Button.fontColor("#ffffff");
            Button.onClick(function () {
              local_1_0.showAirportDetail = false;
            });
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
  }
  AirportOverviewCard(p0, p1, p2) {
    let local_1_0 = p0;
    let local_1_1 = p1;
    this.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.layoutWeight(1);
      Column.padding(10);
      Column.backgroundColor({
        "id": 16777258,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.borderRadius(8);
    }, Column);
    this.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      Text.fontSize(14);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    this.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_1);
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#007AFF");
      Text.margin({
        "top": 5
      });
    }, Text);
    Text.pop();
    Column.pop();
  }
  RestrictedAreaDetailSheet(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.selectedRestrictedArea) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.height("100%");
            Column.backgroundColor({
              "id": 16777257,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.padding({
              "left": 20,
              "right": 20,
              "top": 15,
              "bottom": 15
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Image.create({
              "id": 16777364,
              "type": 20000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Image.width(48);
            Image.height(48);
            Image.margin({
              "right": 12
            });
          }, Image);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.layoutWeight(1);
            Column.padding({
              "left": 12
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.selectedRestrictedArea.text);
            Text.fontSize(22);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({
              "id": 125830982,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("限制区域");
            Text.fontSize(14);
            Text.fontColor({
              "id": 125830983,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
          }, Text);
          Text.pop();
          Column.pop();
          Row.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.backgroundColor({
              "id": 16777258,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Column.borderRadius(12);
            Column.padding({
              "left": 15,
              "right": 15,
              "top": 15
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("区域详情");
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Medium);
            Text.alignSelf(ItemAlign.Center);
            Text.padding({
              "bottom": 10
            });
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
          local_1_0.DetailRow.bind(local_1_0)("区域类型", local_1_0.getAreaType(local_1_0.selectedRestrictedArea.text));
          local_1_0.DetailRow.bind(local_1_0)("坐标点数", local_1_0.selectedRestrictedArea.coordinates.length.toString());
          local_1_0.DetailRow.bind(local_1_0)("坐标范围", local_1_0.getCoordinateRange(local_1_0.selectedRestrictedArea.coordinates));
          Column.pop();
          Column.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.padding({
              "left": 15,
              "right": 15,
              "top": 15,
              "bottom": 15
            });
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("关闭");
            Button.layoutWeight(1);
            Button.height(40);
            Button.fontSize(16);
            Button.backgroundColor("#007AFF");
            Button.fontColor("#ffffff");
            Button.onClick(function () {
              local_1_0.showRestrictedAreaDetail = false;
            });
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
  }
  getAreaType(p0) {
    if (p0.includes("防空识别区")) {
      return "防空识别区";
    }
    if (p0.includes("FIR")) {
      return "飞行情报区";
    }
    if (p0.includes("靶场")) {
      return "靶场";
    }
    if (p0.includes("限制")) {
      return "限制区域";
    }
    return "其他区域";
  }
  getCoordinateRange(p0) {
    let v2, v3, v4, v5, v6, v9, v11;
    if (p0.length === 0) {
      return "N/A";
    }
    v6 = p0[Symbol.iterator]();
    v2 = p0[0][1];
    v3 = p0[0][1];
    v4 = p0[0][0];
    v5 = p0[0][0];
    while (true) {
      v9 = v6.next();
      if (v9.done) break;
      v9 = v9.value;
      v11 = v9[0];
      v9 = v9[1];
      if (v9 < v3) {
        v3 = v9;
      }
      if (v9 > v2) {
        v2 = v9;
      }
      if (v11 < v5) {
        v5 = v11;
      }
      if (v11 > v4) {
        v4 = v11;
      }
    }
    return "" + v3.toFixed(4) + "° ~ " + v2.toFixed(4) + "°, " + v5.toFixed(4) + "° ~ " + v4.toFixed(4) + "°";
  }
  RouteDetailSheet(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height(350);
      Column.backgroundColor({
        "id": 16777257,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.padding({
        "top": 20,
        "bottom": 20
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("航路信息");
      Text.fontSize(20);
      Text.fontWeight(FontWeight.Bold);
      Text.margin({
        "bottom": 20
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("90%");
      Column.margin({
        "bottom": 20
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.currentRoute);
      Text.fontSize(16);
      Text.fontColor("#000000");
      Text.width("100%");
      Text.height(150);
      Text.backgroundColor("#f0f0f0");
      Text.borderRadius(8);
      Text.padding(12);
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("复制航路信息");
      Button.width("90%");
      Button.height(45);
      Button.fontSize(16);
      Button.backgroundColor("#007AFF");
      Button.fontColor("#ffffff");
      Button.borderRadius(8);
      Button.onClick(function () {
        local_1_0.copyToClipboard(local_1_0.currentRoute);
        local_1_0.showRouteDetail = false;
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("关闭");
      Button.width("90%");
      Button.height(45);
      Button.fontSize(16);
      Button.backgroundColor("#f0f0f0");
      Button.fontColor("#333333");
      Button.borderRadius(8);
      Button.margin({
        "top": 10
      });
      Button.onClick(function () {
        local_1_0.showRouteDetail = false;
      });
    }, Button);
    Button.pop();
    Column.pop();
  }
  ATCStatusCard(p0, p1, p2) {
    let local_1_0 = p0;
    let local_1_1 = p1;
    this.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.layoutWeight(1);
      Column.padding(10);
      Column.backgroundColor({
        "id": 16777258,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.borderRadius(8);
    }, Column);
    this.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0);
      Text.fontSize(14);
      Text.fontColor({
        "id": 125830983,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    this.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_1);
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#007AFF");
      Text.margin({
        "top": 5
      });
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
      Stack.backgroundColor({
        "id": 16777257,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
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
          "page": "entry/src/main/ets/pages/map.ets",
          "line": 2657,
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
      Row.zIndex(10);
      Row.hitTestBehavior(HitTestMode.Transparent);
    }, Row);
    local_1_0.OnlineStatusDisplay.bind(local_1_0)();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.position({
        "x": "100%",
        "y": 40
      });
      Row.translate({
        "x": -65,
        "y": 0
      });
      Row.zIndex(10);
      Row.bindSheet({
        "value": local_1_0.isSettingsSheetShow,
        "changeEvent": function (p0) {
          local_1_0.isSettingsSheetShow = p0;
        }
      }, {
        "builder": function () {
          local_1_0.SettingsSheetBuilder();
        }
      }, {
        "preferType": SheetType.CENTER,
        "detents": [SheetSize.MEDIUM],
        "dragBar": true,
        "showClose": true,
        "title": {
          "title": "地图设置"
        },
        "backgroundColor": Color.Transparent,
        "systemMaterial": new uiMaterial.ImmersiveMaterial({
          "style": uiMaterial.ImmersiveStyle.ULTRA_THIN
        })
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("󰀠");
      Button.width(48);
      Button.height(48);
      Button.fontSize(24);
      Button.backgroundColor("#00000066");
      Button.fontColor("#ffffff");
      Button.borderRadius(8);
      Button.padding(0);
      Button.onClick(function () {
        local_1_0.isSettingsSheetShow = true;
      });
    }, Button);
    Button.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.zIndex(20);
      Row.bindSheet({
        "value": local_1_0.showPilotDetail,
        "changeEvent": function (p0) {
          local_1_0.showPilotDetail = p0;
        }
      }, {
        "builder": function () {
          local_1_0.PilotDetailSheet();
        }
      }, {
        "preferType": SheetType.POPUP,
        "detents": [SheetSize.MEDIUM],
        "dragBar": true,
        "showClose": true
      });
    }, Row);
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.zIndex(20);
      Row.bindSheet({
        "value": local_1_0.showATCDetail,
        "changeEvent": function (p0) {
          local_1_0.showATCDetail = p0;
        }
      }, {
        "builder": function () {
          local_1_0.ATCDetailSheet();
        }
      }, {
        "preferType": SheetType.POPUP,
        "detents": [SheetSize.MEDIUM],
        "dragBar": true,
        "showClose": true
      });
    }, Row);
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.zIndex(20);
      Row.bindSheet({
        "value": local_1_0.showAirportDetail,
        "changeEvent": function (p0) {
          local_1_0.showAirportDetail = p0;
        }
      }, {
        "builder": function () {
          local_1_0.AirportDetailSheet();
        }
      }, {
        "preferType": SheetType.POPUP,
        "detents": [SheetSize.MEDIUM],
        "dragBar": true,
        "showClose": true
      });
    }, Row);
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.zIndex(20);
      Row.bindSheet({
        "value": local_1_0.showRestrictedAreaDetail,
        "changeEvent": function (p0) {
          local_1_0.showRestrictedAreaDetail = p0;
        }
      }, {
        "builder": function () {
          local_1_0.RestrictedAreaDetailSheet();
        }
      }, {
        "preferType": SheetType.POPUP,
        "detents": [SheetSize.MEDIUM],
        "dragBar": true,
        "showClose": true
      });
    }, Row);
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.zIndex(20);
      Row.bindSheet({
        "value": local_1_0.showRouteDetail,
        "changeEvent": function (p0) {
          local_1_0.showRouteDetail = p0;
        }
      }, {
        "builder": function () {
          local_1_0.RouteDetailSheet();
        }
      }, {
        "preferType": SheetType.POPUP,
        "detents": [SheetSize.MEDIUM],
        "dragBar": true,
        "showClose": true
      });
    }, Row);
    Row.pop();
    Stack.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new HuaweiMapDemo(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/map",
  "pageFullPath": "entry/src/main/ets/pages/map",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
/*
* class name:L&entry/src/main/ets/pages/LiveView&;
* Source code created from a .abc file.
*/
import { LiveDataService } from "@normalized:N&&&entry/src/main/ets/utils/LiveDataService&";
import { LiveViewController } from "@normalized:N&&&entry/src/main/ets/utils/LiveViewUtil&";
import http from "@ohos:net.http";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class LiveViewPage extends ViewPU {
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
    v1.__isCreatingLiveView = new ObservedPropertySimplePU(false, v1, "isCreatingLiveView");
    v1.__isUpdatingLiveView = new ObservedPropertySimplePU(false, v1, "isUpdatingLiveView");
    v1.__isEndingLiveView = new ObservedPropertySimplePU(false, v1, "isEndingLiveView");
    v1.__creationResult = new ObservedPropertySimplePU("", v1, "creationResult");
    v1.__showResult = new ObservedPropertySimplePU(false, v1, "showResult");
    v1.__refreshInterval = new ObservedPropertySimplePU(60, v1, "refreshInterval");
    v1.__onlinePilots = new ObservedPropertyObjectPU([], v1, "onlinePilots");
    v1.__isLoadingPilots = new ObservedPropertySimplePU(false, v1, "isLoadingPilots");
    v1.__selectedPilotIndex = new ObservedPropertySimplePU(-1, v1, "selectedPilotIndex");
    v1.__isLiveViewActive = new ObservedPropertySimplePU(false, v1, "isLiveViewActive");
    v1.refreshTimer = null;
    v1.pushKitTimer = null;
    v1.activityId = 0;
    v1.setInitiallyProvidedValue(p1);
    v1.finalizeConstruction();
    return v1;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.isCreatingLiveView !== undefined) {
      this.isCreatingLiveView = p0.isCreatingLiveView;
    }
    if (p0.isUpdatingLiveView !== undefined) {
      this.isUpdatingLiveView = p0.isUpdatingLiveView;
    }
    if (p0.isEndingLiveView !== undefined) {
      this.isEndingLiveView = p0.isEndingLiveView;
    }
    if (p0.creationResult !== undefined) {
      this.creationResult = p0.creationResult;
    }
    if (p0.showResult !== undefined) {
      this.showResult = p0.showResult;
    }
    if (p0.refreshInterval !== undefined) {
      this.refreshInterval = p0.refreshInterval;
    }
    if (p0.onlinePilots !== undefined) {
      this.onlinePilots = p0.onlinePilots;
    }
    if (p0.isLoadingPilots !== undefined) {
      this.isLoadingPilots = p0.isLoadingPilots;
    }
    if (p0.selectedPilotIndex !== undefined) {
      this.selectedPilotIndex = p0.selectedPilotIndex;
    }
    if (p0.isLiveViewActive !== undefined) {
      this.isLiveViewActive = p0.isLiveViewActive;
    }
    if (p0.refreshTimer !== undefined) {
      this.refreshTimer = p0.refreshTimer;
    }
    if (p0.pushKitTimer !== undefined) {
      this.pushKitTimer = p0.pushKitTimer;
    }
    if (p0.activityId !== undefined) {
      this.activityId = p0.activityId;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__isCreatingLiveView.purgeDependencyOnElmtId(p0);
    this.__isUpdatingLiveView.purgeDependencyOnElmtId(p0);
    this.__isEndingLiveView.purgeDependencyOnElmtId(p0);
    this.__creationResult.purgeDependencyOnElmtId(p0);
    this.__showResult.purgeDependencyOnElmtId(p0);
    this.__refreshInterval.purgeDependencyOnElmtId(p0);
    this.__onlinePilots.purgeDependencyOnElmtId(p0);
    this.__isLoadingPilots.purgeDependencyOnElmtId(p0);
    this.__selectedPilotIndex.purgeDependencyOnElmtId(p0);
    this.__isLiveViewActive.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__isCreatingLiveView.aboutToBeDeleted();
    this.__isUpdatingLiveView.aboutToBeDeleted();
    this.__isEndingLiveView.aboutToBeDeleted();
    this.__creationResult.aboutToBeDeleted();
    this.__showResult.aboutToBeDeleted();
    this.__refreshInterval.aboutToBeDeleted();
    this.__onlinePilots.aboutToBeDeleted();
    this.__isLoadingPilots.aboutToBeDeleted();
    this.__selectedPilotIndex.aboutToBeDeleted();
    this.__isLiveViewActive.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get isCreatingLiveView() {
    return this.__isCreatingLiveView.get();
  }
  set isCreatingLiveView(p0) {
    this.__isCreatingLiveView.set(p0);
  }
  get isUpdatingLiveView() {
    return this.__isUpdatingLiveView.get();
  }
  set isUpdatingLiveView(p0) {
    this.__isUpdatingLiveView.set(p0);
  }
  get isEndingLiveView() {
    return this.__isEndingLiveView.get();
  }
  set isEndingLiveView(p0) {
    this.__isEndingLiveView.set(p0);
  }
  get creationResult() {
    return this.__creationResult.get();
  }
  set creationResult(p0) {
    this.__creationResult.set(p0);
  }
  get showResult() {
    return this.__showResult.get();
  }
  set showResult(p0) {
    this.__showResult.set(p0);
  }
  get refreshInterval() {
    return this.__refreshInterval.get();
  }
  set refreshInterval(p0) {
    this.__refreshInterval.set(p0);
  }
  get onlinePilots() {
    return this.__onlinePilots.get();
  }
  set onlinePilots(p0) {
    this.__onlinePilots.set(p0);
  }
  get isLoadingPilots() {
    return this.__isLoadingPilots.get();
  }
  set isLoadingPilots(p0) {
    this.__isLoadingPilots.set(p0);
  }
  get selectedPilotIndex() {
    return this.__selectedPilotIndex.get();
  }
  set selectedPilotIndex(p0) {
    this.__selectedPilotIndex.set(p0);
  }
  get isLiveViewActive() {
    return this.__isLiveViewActive.get();
  }
  set isLiveViewActive(p0) {
    this.__isLiveViewActive.set(p0);
  }
  static getEntryName() {
    return "LiveViewPage";
  }
  aboutToAppear() {
    this.loadOnlinePilots();
  }
  async loadOnlinePilots() {
    this.isLoadingPilots = true;
    try {
      this.onlinePilots = await LiveDataService.fetchOnlinePilots();
      this.isLoadingPilots = false;
    } catch (catchAcc) {
      console.error("获取在线飞行员列表失败:", catchAcc);
      this.isLoadingPilots = false;
      this.showMessage("获取在线飞行员列表失败: " + catchAcc.message, false);
    }
    return undefined;
  }
  showMessage(p0, p1) {
    let local_1_0 = this;
    local_1_0.creationResult = p0;
    local_1_0.showResult = true;
    setTimeout(function () {
      local_1_0.showResult = false;
    }, 3000);
  }
  selectPilot(p0) {
    this.selectedPilotIndex = p0;
    LiveViewController.setSelectedPilot(this.onlinePilots[p0]);
  }
  async createLiveViewDemo() {
    let v0, v7 /*LiveViewController*/, v8 /*LiveViewController*/, v9 /*LiveDataService*/;
    if (this.selectedPilotIndex === -1) {
      this.showMessage("请先选择一个飞行员", false);
      return undefined;
    }
    this.isCreatingLiveView = true;
    this.showResult = false;
    try {
      v7 = LiveViewController.getDeviceId();
      if (!v7) {
        throw new Error("设备ID获取失败");
      }
      try {
        v0 = await LiveDataService.fetchPushToken(v7);
        v9 = v0;
        if (!v0) {
          throw new Error("未能获取到推送令牌");
        }
        v8 = LiveViewController.convertPilotToFlightData(this.onlinePilots[this.selectedPilotIndex]);
        try {
          v0 = await this.getAuthorizationToken();
          if (!v0) {
            throw new Error("未能获取到授权令牌");
          }
          this.activityId = parseInt(Date.now().toString().slice(-9));
          await LiveViewController.buildWantAgent();
          await LiveViewController.startRemoteLiveViewViaPushKit(v9, v8, this.activityId, v0);
          await LiveDataService.createRemoteLiveView(v7, v8);
          console.log("实况窗创建成功");
          this.isLiveViewActive = true;
          this.showMessage("实况窗创建成功", true);
          this.startPushKitAutoRefresh(v9, v0);
        } catch (catchAcc) {
          console.error("获取JWT令牌失败:", catchAcc);
          throw new Error("获取授权令牌失败: " + catchAcc.message);
        }
      } catch (catchAcc) {
        console.error("获取Push Token失败:", catchAcc);
        throw new Error("获取推送令牌失败: " + catchAcc.message);
      }
    } catch (catchAcc) {
      console.error("实况窗创建失败:", catchAcc);
      this.showMessage("实况窗创建失败: " + (catchAcc.message || "请检查实况窗开关是否开启"), false);
      try {
        await LiveViewController.endLiveView();
      } catch (catchAcc) {
        console.error("结束本地实况窗失败:", catchAcc);
      }
    } finally {
      this.isCreatingLiveView = false;
    }
  }
  async updateLiveViewDemo() {
    let v0, v7 /*LiveDataService*/, v8 /*LiveViewController*/, v10 /*LiveDataService*/, acc;
    let local_1_0 = this;
    if (!local_1_0.isLiveViewActive) {
      local_1_0.showMessage("请先创建实况窗", false);
      return undefined;
    }
    local_1_0.isUpdatingLiveView = true;
    local_1_0.showResult = false;
    try {
      acc = (await LiveDataService.fetchOnlinePilots()).find(function (p0) {
        return p0.callsign === local_1_0.onlinePilots[local_1_0.selectedPilotIndex].callsign;
      });
      if (acc) {
        v7 = LiveViewController.convertPilotToFlightData(acc);
        v8 = LiveViewController.getDeviceId();
        if (!v8) {
          throw new Error("设备ID获取失败");
        }
        try {
          v0 = await LiveDataService.fetchPushToken(v8);
          v10 = v0;
          if (!v0) {
            throw new Error("未能获取到推送令牌");
          }
          try {
            v0 = await local_1_0.getAuthorizationToken();
            if (!v0) {
              throw new Error("未能获取到授权令牌");
            }
            await LiveViewController.updateRemoteLiveViewViaPushKit(v10, v7, local_1_0.activityId, v0);
            await LiveDataService.updateRemoteLiveView(v8, v7);
          } catch (catchAcc) {
            console.error("获取JWT令牌失败:", catchAcc);
            throw new Error("获取授权令牌失败: " + catchAcc.message);
          }
        } catch (catchAcc) {
          console.error("获取Push Token失败:", catchAcc);
          throw new Error("获取推送令牌失败: " + catchAcc.message);
        }
      }
      console.log("实况窗更新成功");
      local_1_0.showMessage("实况窗更新成功", true);
    } catch (catchAcc) {
      console.error("实况窗更新失败:", catchAcc);
      local_1_0.showMessage("实况窗更新失败: " + (catchAcc.message || "请检查实况窗是否已创建"), false);
    } finally {
      local_1_0.isUpdatingLiveView = false;
    }
  }
  async endLiveViewDemo() {
    let v0, v6 /*LiveViewController*/, v9 /*LiveDataService*/;
    if (!this.isLiveViewActive) {
      this.showMessage("当前没有活跃的实况窗", false);
      return undefined;
    }
    this.isEndingLiveView = true;
    this.showResult = false;
    try {
      v6 = LiveViewController.getDeviceId();
      if (!v6) {
        throw new Error("设备ID获取失败");
      }
      try {
        v0 = await LiveDataService.fetchPushToken(v6);
        v9 = v0;
        if (!v0) {
          throw new Error("未能获取到推送令牌");
        }
        try {
          v0 = await this.getAuthorizationToken();
          if (!v0) {
            throw new Error("未能获取到授权令牌");
          }
          await LiveViewController.endRemoteLiveViewViaPushKit(v9, this.activityId, v0);
          await LiveDataService.endRemoteLiveView(v6);
          console.log("实况窗结束成功");
          this.isLiveViewActive = false;
          this.stopAutoRefresh();
          this.stopPushKitAutoRefresh();
          this.showMessage("实况窗已结束", true);
        } catch (catchAcc) {
          console.error("获取JWT令牌失败:", catchAcc);
          throw new Error("获取授权令牌失败: " + catchAcc.message);
        }
      } catch (catchAcc) {
        console.error("获取Push Token失败:", catchAcc);
        throw new Error("获取推送令牌失败: " + catchAcc.message);
      }
    } catch (catchAcc) {
      console.error("实况窗结束失败:", catchAcc);
      this.showMessage("实况窗结束失败: " + (catchAcc.message || "操作失败"), false);
    } finally {
      this.isEndingLiveView = false;
    }
  }
  startAutoRefresh() {
    let local_1_0 = this;
    if (local_1_0.refreshTimer) {
      clearInterval(local_1_0.refreshTimer);
    }
    local_1_0.refreshTimer = setInterval(function () {
      if (local_1_0.isLiveViewActive) {
        LiveViewController.updateLiveView().then(function (p0) {
          console.log("实况窗自动更新成功:", p0);
        }).catch(function (p0) {
          console.error("实况窗自动更新失败:", p0);
        });
      }
    }, local_1_0.refreshInterval * 1000);
  }
  stopAutoRefresh() {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
      this.refreshTimer = null;
    }
  }
  startPushKitAutoRefresh(p0, p1) {
    let local_1_2 = this;
    let local_1_0 = p0;
    let local_1_1 = p1;
    if (local_1_2.pushKitTimer) {
      clearInterval(local_1_2.pushKitTimer);
    }
    local_1_2.pushKitTimer = setInterval(async function () {
      let acc;
      if (local_1_2.isLiveViewActive && (acc = !(local_1_2.selectedPilotIndex !== -1), local_1_2.selectedPilotIndex !== -1)) {
        try {
          acc = (await LiveDataService.fetchOnlinePilots()).find(function (p0) {
            return p0.callsign === local_1_2.onlinePilots[local_1_2.selectedPilotIndex].callsign;
          });
          if (acc) {
            await LiveViewController.updateRemoteLiveViewViaPushKit(local_1_0, LiveViewController.convertPilotToFlightData(acc), local_1_2.activityId, local_1_1);
            console.log("Push Kit实况窗自动更新成功");
          }
        } catch (catchAcc) {
          console.error("Push Kit实况窗自动更新失败:", catchAcc);
        }
      }
      return undefined;
    }, 60000);
  }
  stopPushKitAutoRefresh() {
    if (this.pushKitTimer) {
      clearInterval(this.pushKitTimer);
      this.pushKitTimer = null;
    }
  }
  async getAuthorizationToken() {
    let v0, v3 /*http*/;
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
      console.error("获取JWT令牌失败:", catchAcc);
      throw new Error("获取授权令牌失败: " + catchAcc.message);
    }
  }
  aboutToDisappear() {
    this.stopAutoRefresh();
    this.stopPushKitAutoRefresh();
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 20
      });
      Column.width("100%");
      Column.height("100%");
      Column.padding({
        "bottom": 20
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("LDP FLY飞行监控实况窗");
      Text.fontSize(24);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#007AFF");
      Text.margin({
        "top": 20
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
      Column.width("100%");
      Column.padding({
        "left": 15,
        "right": 15
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create({
        "space": 10
      });
      Row.width("90%");
      Row.justifyContent(FlexAlign.SpaceBetween);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("在线飞行员 (" + local_1_0.onlinePilots.length + ")");
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#333333");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("刷新");
      Button.width(60);
      Button.height(30);
      Button.fontSize(12);
      Button.enabled(!local_1_0.isLoadingPilots);
      Button.onClick(function () {
        local_1_0.loadOnlinePilots();
      });
    }, Button);
    Button.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isLoadingPilots) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("正在加载...");
            Text.fontSize(14);
            Text.fontColor("#666666");
          }, Text);
          Text.pop();
        });
      } else if (local_1_0.onlinePilots.length === 0) {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("当前没有在线飞行员");
            Text.fontSize(14);
            Text.fontColor("#999999");
          }, Text);
          Text.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(2, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Scroll.create();
            Scroll.width("100%");
            Scroll.height(200);
          }, Scroll);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.padding({
              "left": 15,
              "right": 15
            });
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            ForEach.create();
            local_1_0.forEachUpdateFunction(p0, local_1_0.onlinePilots, function (p0, p1) {
              let local_2_0 = p1;
              let local_2_1 = p0;
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Row.create();
                Row.width("100%");
                Row.height(60);
                Row.padding({
                  "left": 15,
                  "right": 15
                });
                Row.backgroundColor(local_1_0.selectedPilotIndex === local_2_0 ? "#E6F7FF" : "#FFFFFF");
                Row.border({
                  "width": 1,
                  "color": local_1_0.selectedPilotIndex === local_2_0 ? "#007AFF" : "#EEEEEE",
                  "radius": 8
                });
                Row.onClick(function () {
                  local_1_0.selectPilot(local_2_0);
                });
              }, Row);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Column.create({
                  "space": 5
                });
              }, Column);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(local_2_1.callsign);
                Text.fontSize(16);
                Text.fontWeight(local_1_0.selectedPilotIndex === local_2_0 ? FontWeight.Bold : FontWeight.Normal);
                Text.fontColor(local_1_0.selectedPilotIndex === local_2_0 ? "#007AFF" : "#333333");
              }, Text);
              Text.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(local_2_1.realName);
                Text.fontSize(12);
                Text.fontColor("#666666");
              }, Text);
              Text.pop();
              Column.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Blank.create();
              }, Blank);
              Blank.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create("" + local_2_1.departureAirport + " → " + local_2_1.destinationAirport + "");
                Text.fontSize(14);
                Text.fontColor("#666666");
              }, Text);
              Text.pop();
              Row.pop();
            }, function (p0) {
              return p0.cid;
            }, true, false);
          }, ForEach);
          ForEach.pop();
          Column.pop();
          Scroll.pop();
        });
      }
    }, If);
    If.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 15
      });
      Column.width("100%");
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel(local_1_0.isCreatingLiveView ? "创建中..." : "启动/继续实况窗任务");
      Button.enabled(!local_1_0.isCreatingLiveView && !local_1_0.isUpdatingLiveView && !local_1_0.isEndingLiveView && local_1_0.selectedPilotIndex !== -1);
      Button.width("80%");
      Button.height(50);
      Button.fontSize(16);
      Button.fontColor("#ffffff");
      Button.backgroundColor(local_1_0.isCreatingLiveView ? "#cccccc" : "#007AFF");
      Button.borderRadius(25);
      Button.onClick(function () {
        local_1_0.createLiveViewDemo();
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel(local_1_0.isUpdatingLiveView ? "更新中..." : "更新实况窗");
      Button.enabled(!local_1_0.isCreatingLiveView && !local_1_0.isUpdatingLiveView && !local_1_0.isEndingLiveView && local_1_0.isLiveViewActive);
      Button.width("80%");
      Button.height(50);
      Button.fontSize(16);
      Button.fontColor("#ffffff");
      Button.backgroundColor(local_1_0.isUpdatingLiveView ? "#cccccc" : "#34C759");
      Button.borderRadius(25);
      Button.onClick(function () {
        local_1_0.updateLiveViewDemo();
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel(local_1_0.isEndingLiveView ? "结束中..." : "结束实况窗");
      Button.enabled(!local_1_0.isCreatingLiveView && !local_1_0.isUpdatingLiveView && !local_1_0.isEndingLiveView && local_1_0.isLiveViewActive);
      Button.width("80%");
      Button.height(50);
      Button.fontSize(16);
      Button.fontColor("#ffffff");
      Button.backgroundColor(local_1_0.isEndingLiveView ? "#cccccc" : "#FF3B30");
      Button.borderRadius(25);
      Button.onClick(function () {
        local_1_0.endLiveViewDemo();
      });
    }, Button);
    Button.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.showResult) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.creationResult);
            Text.fontSize(14);
            Text.fontColor(local_1_0.creationResult.includes("成功") ? "#00AA00" : "#FF0000");
            Text.textAlign(TextAlign.Center);
            Text.padding(10);
          }, Text);
          Text.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 10
      });
      Column.width("80%");
      Column.padding({
        "top": 20
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("注意事项");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#333333");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("1. 实况窗功能需要在系统设置中开启");
      Text.fontSize(12);
      Text.fontColor("#999999");
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("2. 需接入FSD系统后才可创建实况窗");
      Text.fontSize(12);
      Text.fontColor("#999999");
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Blank.create();
      Blank.height(1);
      Blank.layoutWeight(1);
    }, Blank);
    Blank.pop();
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new LiveViewPage(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/LiveView",
  "pageFullPath": "entry/src/main/ets/pages/LiveView",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
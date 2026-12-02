/*
* class name:L&entry/src/main/ets/pages/FloatBall&;
* Source code created from a .abc file.
*/
import { FloatBallController } from "@normalized:N&&&entry/src/main/ets/utils/FloatBallUtil&";
import { LiveDataService } from "@normalized:N&&&entry/src/main/ets/utils/LiveDataService&";
import uiMaterial from "@ohos:arkui.uiMaterial";
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class FloatBallPage extends ViewPU {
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
    v1.__isCreatingFloatBall = new ObservedPropertySimplePU(false, v1, "isCreatingFloatBall");
    v1.__isUpdatingFloatBall = new ObservedPropertySimplePU(false, v1, "isUpdatingFloatBall");
    v1.__isStoppingFloatBall = new ObservedPropertySimplePU(false, v1, "isStoppingFloatBall");
    v1.__showResult = new ObservedPropertySimplePU(false, v1, "showResult");
    v1.__resultMessage = new ObservedPropertySimplePU("", v1, "resultMessage");
    v1.__isSuccess = new ObservedPropertySimplePU(false, v1, "isSuccess");
    v1.__onlinePilots = new ObservedPropertyObjectPU([], v1, "onlinePilots");
    v1.__isLoadingPilots = new ObservedPropertySimplePU(false, v1, "isLoadingPilots");
    v1.__selectedPilotIndex = new ObservedPropertySimplePU(-1, v1, "selectedPilotIndex");
    v1.__isFloatBallActive = new ObservedPropertySimplePU(false, v1, "isFloatBallActive");
    v1.__autoRefreshEnabled = new ObservedPropertySimplePU(false, v1, "autoRefreshEnabled");
    v1.refreshTimer = null;
    v1.setInitiallyProvidedValue(p1);
    v1.finalizeConstruction();
    return v1;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.isCreatingFloatBall !== undefined) {
      this.isCreatingFloatBall = p0.isCreatingFloatBall;
    }
    if (p0.isUpdatingFloatBall !== undefined) {
      this.isUpdatingFloatBall = p0.isUpdatingFloatBall;
    }
    if (p0.isStoppingFloatBall !== undefined) {
      this.isStoppingFloatBall = p0.isStoppingFloatBall;
    }
    if (p0.showResult !== undefined) {
      this.showResult = p0.showResult;
    }
    if (p0.resultMessage !== undefined) {
      this.resultMessage = p0.resultMessage;
    }
    if (p0.isSuccess !== undefined) {
      this.isSuccess = p0.isSuccess;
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
    if (p0.isFloatBallActive !== undefined) {
      this.isFloatBallActive = p0.isFloatBallActive;
    }
    if (p0.autoRefreshEnabled !== undefined) {
      this.autoRefreshEnabled = p0.autoRefreshEnabled;
    }
    if (p0.refreshTimer !== undefined) {
      this.refreshTimer = p0.refreshTimer;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__isCreatingFloatBall.purgeDependencyOnElmtId(p0);
    this.__isUpdatingFloatBall.purgeDependencyOnElmtId(p0);
    this.__isStoppingFloatBall.purgeDependencyOnElmtId(p0);
    this.__showResult.purgeDependencyOnElmtId(p0);
    this.__resultMessage.purgeDependencyOnElmtId(p0);
    this.__isSuccess.purgeDependencyOnElmtId(p0);
    this.__onlinePilots.purgeDependencyOnElmtId(p0);
    this.__isLoadingPilots.purgeDependencyOnElmtId(p0);
    this.__selectedPilotIndex.purgeDependencyOnElmtId(p0);
    this.__isFloatBallActive.purgeDependencyOnElmtId(p0);
    this.__autoRefreshEnabled.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__isCreatingFloatBall.aboutToBeDeleted();
    this.__isUpdatingFloatBall.aboutToBeDeleted();
    this.__isStoppingFloatBall.aboutToBeDeleted();
    this.__showResult.aboutToBeDeleted();
    this.__resultMessage.aboutToBeDeleted();
    this.__isSuccess.aboutToBeDeleted();
    this.__onlinePilots.aboutToBeDeleted();
    this.__isLoadingPilots.aboutToBeDeleted();
    this.__selectedPilotIndex.aboutToBeDeleted();
    this.__isFloatBallActive.aboutToBeDeleted();
    this.__autoRefreshEnabled.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get isCreatingFloatBall() {
    return this.__isCreatingFloatBall.get();
  }
  set isCreatingFloatBall(p0) {
    this.__isCreatingFloatBall.set(p0);
  }
  get isUpdatingFloatBall() {
    return this.__isUpdatingFloatBall.get();
  }
  set isUpdatingFloatBall(p0) {
    this.__isUpdatingFloatBall.set(p0);
  }
  get isStoppingFloatBall() {
    return this.__isStoppingFloatBall.get();
  }
  set isStoppingFloatBall(p0) {
    this.__isStoppingFloatBall.set(p0);
  }
  get showResult() {
    return this.__showResult.get();
  }
  set showResult(p0) {
    this.__showResult.set(p0);
  }
  get resultMessage() {
    return this.__resultMessage.get();
  }
  set resultMessage(p0) {
    this.__resultMessage.set(p0);
  }
  get isSuccess() {
    return this.__isSuccess.get();
  }
  set isSuccess(p0) {
    this.__isSuccess.set(p0);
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
  get isFloatBallActive() {
    return this.__isFloatBallActive.get();
  }
  set isFloatBallActive(p0) {
    this.__isFloatBallActive.set(p0);
  }
  get autoRefreshEnabled() {
    return this.__autoRefreshEnabled.get();
  }
  set autoRefreshEnabled(p0) {
    this.__autoRefreshEnabled.set(p0);
  }
  static getEntryName() {
    return "FloatBallPage";
  }
  aboutToAppear() {
    this.checkFloatBallStatus();
    this.loadOnlinePilots();
  }
  checkFloatBallStatus() {
    this.isFloatBallActive = FloatBallController.isFloatBallRunning();
    if (this.isFloatBallActive) {
      console.log("检测到闪控球已在运行");
    }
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
    local_1_0.resultMessage = p0;
    local_1_0.isSuccess = p1;
    local_1_0.showResult = true;
    setTimeout(function () {
      local_1_0.showResult = false;
    }, 3000);
  }
  selectPilot(p0) {
    this.selectedPilotIndex = p0;
    FloatBallController.setSelectedPilot(this.onlinePilots[p0]);
  }
  async startFloatBall() {
    let acc;
    let local_1_0 = this;
    if (FloatBallController.isFloatBallRunning()) {
      local_1_0.showMessage("闪控球已在运行中，请使用更新或停止按钮", false);
      local_1_0.isFloatBallActive = true;
      return undefined;
    }
    if (local_1_0.selectedPilotIndex === -1) {
      local_1_0.showMessage("请先选择一个航班", false);
      return undefined;
    }
    local_1_0.isCreatingFloatBall = true;
    local_1_0.showResult = false;
    try {
      acc = FloatBallController.startFloatBall(local_1_0.getUIContext().getHostContext(), function (p0) {
        local_1_0.isFloatBallActive = false;
        local_1_0.stopAutoRefresh();
      });
      await acc;
      local_1_0.isFloatBallActive = true;
      local_1_0.showMessage("闪控球启动成功", true);
      if (local_1_0.autoRefreshEnabled) {
        local_1_0.startAutoRefresh();
      }
    } catch (catchAcc) {
      console.error("闪控球启动失败:", catchAcc);
      if (catchAcc.message.includes("OnStartFloatingBall") || catchAcc.message.includes("abort")) {
        local_1_0.isFloatBallActive = true;
        local_1_0.showMessage("闪控球已在运行中，请使用更新或停止按钮", false);
      } else {
        local_1_0.showMessage("闪控球启动失败: " + catchAcc.message, false);
      }
    } finally {
      local_1_0.isCreatingFloatBall = false;
    }
  }
  async updateFloatBall() {
    if (!this.isFloatBallActive) {
      this.showMessage("请先启动闪控球", false);
      return undefined;
    }
    this.isUpdatingFloatBall = true;
    this.showResult = false;
    try {
      await FloatBallController.updateFloatBall(this.getUIContext().getHostContext());
      this.showMessage("闪控球更新成功", true);
    } catch (catchAcc) {
      console.error("闪控球更新失败:", catchAcc);
      this.showMessage("闪控球更新失败: " + catchAcc.message, false);
    } finally {
      this.isUpdatingFloatBall = false;
    }
  }
  async stopFloatBall() {
    if (!this.isFloatBallActive) {
      this.showMessage("当前没有活跃的闪控球", false);
      return undefined;
    }
    this.isStoppingFloatBall = true;
    this.showResult = false;
    try {
      await FloatBallController.stopFloatBall();
      this.isFloatBallActive = false;
      this.stopAutoRefresh();
      this.showMessage("闪控球已停止", true);
    } catch (catchAcc) {
      console.error("闪控球停止失败:", catchAcc);
      this.showMessage("闪控球停止失败: " + catchAcc.message, false);
    } finally {
      this.isStoppingFloatBall = false;
    }
  }
  startAutoRefresh() {
    let local_1_0 = this;
    if (local_1_0.refreshTimer) {
      clearInterval(local_1_0.refreshTimer);
    }
    local_1_0.refreshTimer = setInterval(async function () {
      if (local_1_0.isFloatBallActive && local_1_0.selectedPilotIndex !== -1) {
        try {
          await FloatBallController.updateFloatBall(local_1_0.getUIContext().getHostContext());
          console.log("闪控球自动更新成功");
        } catch (catchAcc) {
          console.error("闪控球自动更新失败:", catchAcc);
        }
      }
      return undefined;
    }, 60000);
  }
  stopAutoRefresh() {
    if (this.refreshTimer) {
      clearInterval(this.refreshTimer);
      this.refreshTimer = null;
    }
  }
  toggleAutoRefresh() {
    this.autoRefreshEnabled = !this.autoRefreshEnabled;
    if (this.autoRefreshEnabled && this.isFloatBallActive) {
      this.startAutoRefresh();
      this.showMessage("已开启自动刷新", true);
    } else {
      this.stopAutoRefresh();
      this.showMessage("已关闭自动刷新", true);
    }
  }
  aboutToDisappear() {
    this.stopAutoRefresh();
    FloatBallController.cleanup();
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
      Text.create("LDP FLY飞行监控闪控球");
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
      Text.create("在线航班 (" + local_1_0.onlinePilots.length + ")");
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
            Text.create("当前没有在线航班");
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
      Button.createWithLabel(local_1_0.isCreatingFloatBall ? "启动中..." : "启动闪控球");
      Button.enabled(!local_1_0.isCreatingFloatBall && !local_1_0.isUpdatingFloatBall && !local_1_0.isStoppingFloatBall && local_1_0.selectedPilotIndex !== -1 && !local_1_0.isFloatBallActive);
      Button.width("80%");
      Button.height(50);
      Button.fontSize(16);
      Button.fontColor("#ffffff");
      Button.backgroundColor(local_1_0.isCreatingFloatBall ? "#cccccc" : local_1_0.isFloatBallActive ? "#cccccc" : "#007AFF");
      Button.borderRadius(25);
      Button.onClick(function () {
        local_1_0.startFloatBall();
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel(local_1_0.isUpdatingFloatBall ? "更新中..." : "更新闪控球");
      Button.enabled(!local_1_0.isCreatingFloatBall && !local_1_0.isUpdatingFloatBall && !local_1_0.isStoppingFloatBall && local_1_0.isFloatBallActive);
      Button.width("80%");
      Button.height(50);
      Button.fontSize(16);
      Button.fontColor("#ffffff");
      Button.backgroundColor(local_1_0.isUpdatingFloatBall ? "#cccccc" : local_1_0.isFloatBallActive ? "#34C759" : "#cccccc");
      Button.borderRadius(25);
      Button.onClick(function () {
        local_1_0.updateFloatBall();
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel(local_1_0.isStoppingFloatBall ? "停止中..." : "停止闪控球");
      Button.enabled(!local_1_0.isCreatingFloatBall && !local_1_0.isUpdatingFloatBall && !local_1_0.isStoppingFloatBall && local_1_0.isFloatBallActive);
      Button.width("80%");
      Button.height(50);
      Button.fontSize(16);
      Button.fontColor("#ffffff");
      Button.backgroundColor(local_1_0.isStoppingFloatBall ? "#cccccc" : local_1_0.isFloatBallActive ? "#FF3B30" : "#cccccc");
      Button.borderRadius(25);
      Button.onClick(function () {
        local_1_0.stopFloatBall();
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create({
        "space": 10
      });
      Row.width("80%");
      Row.justifyContent(FlexAlign.Center);
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("自动刷新（60秒）");
      Text.fontSize(14);
      Text.fontColor("#666666");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Toggle.create({
        "type": ToggleType.Switch,
        "isOn": local_1_0.autoRefreshEnabled
      });
      Toggle.onChange(function (p0) {
        local_1_0.toggleAutoRefresh();
      });
      Toggle.systemMaterial(new uiMaterial.Material());
    }, Toggle);
    Toggle.pop();
    Row.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.showResult) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.resultMessage);
            Text.fontSize(14);
            Text.fontColor(local_1_0.isSuccess ? "#00AA00" : "#FF0000");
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
      Text.create("使用说明");
      Text.fontSize(16);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#333333");
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("1. 闪控球显示\"飞行中\"和航班号");
      Text.fontSize(12);
      Text.fontColor("#999999");
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("2. 点击闪控球可跳转到地图页面");
      Text.fontSize(12);
      Text.fontColor("#999999");
      Text.textAlign(TextAlign.Start);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("3. 如果闪控球无法更新，请长按删除后重新创建");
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
  return new FloatBallPage(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/FloatBall",
  "pageFullPath": "entry/src/main/ets/pages/FloatBall",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
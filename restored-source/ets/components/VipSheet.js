/*
* class name:L&entry/src/main/ets/components/VipSheet&;
* Source code created from a .abc file.
*/
import BuildProfile from "@normalized:N&&&entry/build/default/generated/profile/default/BuildProfile&";
import http from "@ohos:net.http";
import iap from "@hms:core.iap";
import preferences from "@ohos:data.preferences";
import promptAction from "@ohos:promptAction";
import router from "@ohos:router";
let local_0_0, local_0_1, local_0_2, local_0_3, local_0_4;
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
local_0_0 = "VipSheet";
local_0_3 = "https://system.ldpfly.cn/hmos/iap";
local_0_1 = new Map([["ldpfly_vip_month1", iap.ProductType.NONRENEWABLE], ["ldpfly_vip_year1", iap.ProductType.NONRENEWABLE], ["ldpfly_vip_forever_nc", iap.ProductType.NONCONSUMABLE], ["ldpfly_vip_auto_month1", iap.ProductType.AUTORENEWABLE], ["ldpfly_vip_redeem_forever_nc", iap.ProductType.NONCONSUMABLE]]);
local_0_2 = "ldpfly_vip_auto_month1";
local_0_4 = "ldpfly_vip_redeem_forever_nc";
export class VipSheetContent extends ViewPU {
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
    v0.__products = new ObservedPropertyObjectPU([], v0, "products");
    v0.__isVip = new ObservedPropertySimplePU(false, v0, "isVip");
    v0.__expireTime = new ObservedPropertySimplePU("", v0, "expireTime");
    v0.__isForever = new ObservedPropertySimplePU(false, v0, "isForever");
    v0.__loading = new ObservedPropertySimplePU(false, v0, "loading");
    v0.__busy = new ObservedPropertySimplePU(false, v0, "busy");
    v0.__busyProductId = new ObservedPropertySimplePU("", v0, "busyProductId");
    v0.__autoSubscribed = new ObservedPropertySimplePU(false, v0, "autoSubscribed");
    v0.__everAuto = new ObservedPropertySimplePU(false, v0, "everAuto");
    v0.clientHasSub = false;
    v0.serverHasSub = false;
    v0.serverChecked = false;
    v0.serverFailed = false;
    v0.__callsign = new ObservedPropertySimplePU("", v0, "callsign");
    v0.__redeemCode = new ObservedPropertySimplePU("", v0, "redeemCode");
    v0.__redeeming = new ObservedPropertySimplePU(false, v0, "redeeming");
    v0.__agreeTerms = new ObservedPropertySimplePU(true, v0, "agreeTerms");
    v0.context = getContext(v0);
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.products !== undefined) {
      this.products = p0.products;
    }
    if (p0.isVip !== undefined) {
      this.isVip = p0.isVip;
    }
    if (p0.expireTime !== undefined) {
      this.expireTime = p0.expireTime;
    }
    if (p0.isForever !== undefined) {
      this.isForever = p0.isForever;
    }
    if (p0.loading !== undefined) {
      this.loading = p0.loading;
    }
    if (p0.busy !== undefined) {
      this.busy = p0.busy;
    }
    if (p0.busyProductId !== undefined) {
      this.busyProductId = p0.busyProductId;
    }
    if (p0.autoSubscribed !== undefined) {
      this.autoSubscribed = p0.autoSubscribed;
    }
    if (p0.everAuto !== undefined) {
      this.everAuto = p0.everAuto;
    }
    if (p0.clientHasSub !== undefined) {
      this.clientHasSub = p0.clientHasSub;
    }
    if (p0.serverHasSub !== undefined) {
      this.serverHasSub = p0.serverHasSub;
    }
    if (p0.serverChecked !== undefined) {
      this.serverChecked = p0.serverChecked;
    }
    if (p0.serverFailed !== undefined) {
      this.serverFailed = p0.serverFailed;
    }
    if (p0.callsign !== undefined) {
      this.callsign = p0.callsign;
    }
    if (p0.redeemCode !== undefined) {
      this.redeemCode = p0.redeemCode;
    }
    if (p0.redeeming !== undefined) {
      this.redeeming = p0.redeeming;
    }
    if (p0.agreeTerms !== undefined) {
      this.agreeTerms = p0.agreeTerms;
    }
    if (p0.context !== undefined) {
      this.context = p0.context;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__products.purgeDependencyOnElmtId(p0);
    this.__isVip.purgeDependencyOnElmtId(p0);
    this.__expireTime.purgeDependencyOnElmtId(p0);
    this.__isForever.purgeDependencyOnElmtId(p0);
    this.__loading.purgeDependencyOnElmtId(p0);
    this.__busy.purgeDependencyOnElmtId(p0);
    this.__busyProductId.purgeDependencyOnElmtId(p0);
    this.__autoSubscribed.purgeDependencyOnElmtId(p0);
    this.__everAuto.purgeDependencyOnElmtId(p0);
    this.__callsign.purgeDependencyOnElmtId(p0);
    this.__redeemCode.purgeDependencyOnElmtId(p0);
    this.__redeeming.purgeDependencyOnElmtId(p0);
    this.__agreeTerms.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__products.aboutToBeDeleted();
    this.__isVip.aboutToBeDeleted();
    this.__expireTime.aboutToBeDeleted();
    this.__isForever.aboutToBeDeleted();
    this.__loading.aboutToBeDeleted();
    this.__busy.aboutToBeDeleted();
    this.__busyProductId.aboutToBeDeleted();
    this.__autoSubscribed.aboutToBeDeleted();
    this.__everAuto.aboutToBeDeleted();
    this.__callsign.aboutToBeDeleted();
    this.__redeemCode.aboutToBeDeleted();
    this.__redeeming.aboutToBeDeleted();
    this.__agreeTerms.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get products() {
    return this.__products.get();
  }
  set products(p0) {
    this.__products.set(p0);
  }
  get isVip() {
    return this.__isVip.get();
  }
  set isVip(p0) {
    this.__isVip.set(p0);
  }
  get expireTime() {
    return this.__expireTime.get();
  }
  set expireTime(p0) {
    this.__expireTime.set(p0);
  }
  get isForever() {
    return this.__isForever.get();
  }
  set isForever(p0) {
    this.__isForever.set(p0);
  }
  get loading() {
    return this.__loading.get();
  }
  set loading(p0) {
    this.__loading.set(p0);
  }
  get busy() {
    return this.__busy.get();
  }
  set busy(p0) {
    this.__busy.set(p0);
  }
  get busyProductId() {
    return this.__busyProductId.get();
  }
  set busyProductId(p0) {
    this.__busyProductId.set(p0);
  }
  get autoSubscribed() {
    return this.__autoSubscribed.get();
  }
  set autoSubscribed(p0) {
    this.__autoSubscribed.set(p0);
  }
  get everAuto() {
    return this.__everAuto.get();
  }
  set everAuto(p0) {
    this.__everAuto.set(p0);
  }
  get callsign() {
    return this.__callsign.get();
  }
  set callsign(p0) {
    this.__callsign.set(p0);
  }
  get redeemCode() {
    return this.__redeemCode.get();
  }
  set redeemCode(p0) {
    this.__redeemCode.set(p0);
  }
  get redeeming() {
    return this.__redeeming.get();
  }
  set redeeming(p0) {
    this.__redeeming.set(p0);
  }
  get agreeTerms() {
    return this.__agreeTerms.get();
  }
  set agreeTerms(p0) {
    this.__agreeTerms.set(p0);
  }
  aboutToAppear() {
    this.loadCallsign();
  }
  async loadCallsign() {
    try {
      this.callsign = await (await preferences.getPreferences(getContext(this), "AppPreferences")).get("userNickname", "");
    } catch (catchAcc) {
      console.error(local_0_0, JSON.stringify(catchAcc));
    }
    if (this.callsign) {
      this.queryVipStatus();
    }
    this.initIap();
    return undefined;
  }
  async initIap() {
    this.loading = true;
    try {
      await iap.queryEnvironmentStatus(this.context);
      await this.queryProducts();
      await this.queryPurchases(iap.ProductType.NONRENEWABLE);
      await this.queryPurchases(iap.ProductType.NONCONSUMABLE);
      await this.queryPurchases(iap.ProductType.AUTORENEWABLE);
      await this.checkAutoSubscribed();
      await this.queryPurchases(iap.ProductType.CONSUMABLE);
    } catch (catchAcc) {
      console.error(local_0_0, "initIap failed: " + catchAcc.code + " " + catchAcc.message + "");
      if (catchAcc.code !== 1001860054) {
        this.showToast("支付服务初始化失败，请检查网络后重试");
      }
    } finally {
      this.loading = false;
    }
  }
  queryProductsOnce(p0, p1) {
    let acc;
    let local_1_2 = this;
    let local_1_0 = p0;
    let local_1_1 = p1;
    acc = new Promise(function (p0, p1) {
      let acc;
      let local_2_0 = p0;
      let local_2_1 = p1;
      acc = iap.queryProducts(local_1_2.context, {
        "productType": local_1_0,
        "productIds": local_1_1
      }).then(function (p0) {
        let v4;
        let v0 = [];
        for (v4 of p0) {
          if (!v4.id.startsWith("ldpfly_vip_redeem")) {
            v0.push({
              "productId": v4.id,
              "name": v4.name,
              "price": v4.localPrice === undefined ? v4.price : v4.localPrice,
              "description": v4.description,
              "productType": v4.type,
              "busy": false
            });
          }
        }
        local_1_2.products = local_1_2.products.concat(v0);
        local_2_0();
      });
      acc.catch(function (p0) {
        console.error(local_0_0, "queryProducts failed: " + p0.code + " " + p0.message + "");
        local_2_1(p0);
      });
    });
    return acc;
  }
  async queryProducts() {
    let local_1_0, local_1_1, local_1_2;
    let local_1_3 = this;
    local_1_3.products = [];
    local_1_0 = new Map();
    local_0_1.forEach(function (p0, p1) {
      if (!local_1_0.has(p0)) {
        local_1_0.set(p0, []);
      }
      local_1_0.get(p0).push(p1);
    });
    try {
      local_1_1 = [];
      local_1_0.forEach(function (p0, p1) {
        local_1_1.push(local_1_3.queryProductsOnce(p1, p0));
      });
      await Promise.all(local_1_1);
      local_1_2 = new Map([["ldpfly_vip_auto_month1", 0], ["ldpfly_vip_month1", 1], ["ldpfly_vip_year1", 2], ["ldpfly_vip_forever_nc", 3], ["ldpfly_vip_forever", 4]]);
      local_1_3.products.sort(function (p0, p1) {
        let v1 /*order*/ = local_1_2.get(p0.productId) ?? 99;
        let v2 /*order*/ = local_1_2.get(p1.productId);
        return v1 - (v2 ?? 99);
      });
    } catch (catchAcc) {
      console.error(local_0_0, "queryProducts failed: " + catchAcc.code + "");
    }
    return undefined;
  }
  queryPurchases(p0) {
    let acc;
    let local_1_1 = this;
    let local_1_0 = p0;
    acc = new Promise(function (p0, p1) {
      let acc;
      let local_2_0 = p0;
      let local_2_1 = p1;
      acc = iap.queryPurchases(local_1_1.context, {
        "productType": local_1_0
      }).then(function (p0) {
        let v3;
        if (!p0.purchaseDataList || p0.purchaseDataList.length <= 0) {
          local_2_0();
          return;
        }
        for (v3 of p0.purchaseDataList) {
          local_1_1.reportPurchaseData(v3, "");
        }
        local_2_0();
        return;
      });
      acc.catch(function (p0) {
        console.error(local_0_0, "queryPurchases failed: " + p0.code + " " + p0.message + "");
        local_2_1(p0);
      });
    });
    return acc;
  }
  setProductBusy(p0, p1) {
    let local_1_0 = p0;
    let local_1_1 = p1;
    this.products = this.products.map(function (p0) {
      return {
        "productId": p0.productId,
        "name": p0.name,
        "price": p0.price,
        "description": p0.description,
        "productType": p0.productType,
        "busy": p0.productId === local_1_0 ? local_1_1 : p0.busy
      };
    });
  }
  checkAutoSubscribed() {
    let acc;
    let local_1_0 = this;
    acc = new Promise(function (p0) {
      let acc;
      let local_2_0 = p0;
      acc = iap.queryPurchases(local_1_0.context, {
        "productType": iap.ProductType.AUTORENEWABLE,
        "queryType": iap.PurchaseQueryType.CURRENT_ENTITLEMENT
      }).then(function (p0) {
        local_1_0.clientHasSub = !(!p0.purchaseDataList || p0.purchaseDataList.length <= 0);
        local_1_0.updateAutoState();
        local_2_0();
      });
      acc.catch(function (p0) {
        console.error(local_0_0, "checkAutoSubscribed failed: " + p0.code + " " + p0.message + "");
        local_2_0();
      });
    });
    return acc;
  }
  openManagedSubscriptions() {
    let acc;
    let local_1_0 = this;
    acc = iap.showManagedSubscriptions(local_1_0.context, {
      "windowScreenMode": iap.WindowScreenMode.DIALOG_BOX
    }).then(function () {
      local_1_0.queryPurchases(iap.ProductType.AUTORENEWABLE);
      local_1_0.checkAutoSubscribed();
      local_1_0.queryVipStatus();
    });
    acc.catch(function (p0) {
      console.error(local_0_0, "showManagedSubscriptions failed: " + p0.code + " " + p0.message + "");
      local_1_0.queryPurchases(iap.ProductType.AUTORENEWABLE);
      local_1_0.checkAutoSubscribed();
      local_1_0.queryVipStatus();
    });
  }
  async buy(p0) {
    let v0;
    if (this.busy) {
      return undefined;
    }
    if (this.isForever) {
      this.showToast("您已是永久会员，无需重复购买");
      return undefined;
    }
    if (!this.agreeTerms) {
      this.showToast("请先阅读并同意会员服务协议");
      return undefined;
    }
    if (p0.productId === local_0_2 && this.autoSubscribed) {
      this.openManagedSubscriptions();
      return undefined;
    }
    if (!this.callsign) {
      this.showToast("请先登录后再订阅");
      return undefined;
    }
    this.busy = true;
    this.busyProductId = p0.productId;
    this.setProductBusy(p0.productId, true);
    try {
      v0 = await this.preorder(p0.productId);
      if (!v0) {
        this.busy = false;
        this.busy = false;
        this.busyProductId = "";
        this.setProductBusy(p0.productId, false);
        return undefined;
      }
      await this.reportPurchaseData((await iap.createPurchase(this.context, {
        "productType": p0.productType,
        "productId": p0.productId,
        "developerPayload": v0
      })).purchaseData, v0);
    } catch (catchAcc) {
      console.error(local_0_0, "buy failed: " + catchAcc.code + " " + catchAcc.message + "");
      if (catchAcc.code === 1001860051 || catchAcc.code === 1001860001) {
        this.showToast("存在未完成的购买，正在为您补单...");
        await this.queryPurchases(p0.productType);
      } else if (catchAcc.code !== 1001860056) {
        this.showToast("购买未完成，请稍后重试");
      }
    } finally {
      this.busy = false;
      this.busyProductId = "";
      this.setProductBusy(p0.productId, false);
    }
  }
  async reportPurchaseData(p0, p1) {
    let v0, v4, v7 /*TAG*/;
    try {
      v4 = JSON.parse(p0);
      if (!(v4.type === 2 ? v4.jwsSubscriptionStatus : v4.jwsPurchaseOrder)) {
        return undefined;
      }
      v0 = await this.postJson("" + local_0_3 + "/verify.php", JSON.stringify({
        "callsign": this.callsign,
        "orderNo": p1,
        "purchaseData": p0
      }));
      v7 = JSON.parse(v0);
      if (v7.result === "ok" || v7.result === "already_shipped") {
        await this.doFinishPurchase(v4.type, v7.purchaseOrderId || "", v7.purchaseToken || "");
        if (p1 !== "" && v7.result === "ok") {
          this.showToast("开通成功，会员权益已生效");
        }
        this.queryVipStatus();
      } else if (v7.result === "skip") {
        await this.doFinishPurchase(v4.type, v7.purchaseOrderId || "", v7.purchaseToken || "");
      } else if (v7.error === "order refunded") {
        await this.doFinishPurchase(v4.type, v7.purchaseOrderId || "", v7.purchaseToken || "");
        this.showToast("该订单已退款，无法开通会员");
      } else {
        console.error(local_0_0, "verify failed: " + v0 + "");
      }
    } catch (catchAcc) {
      console.error(local_0_0, "reportPurchaseData error: " + JSON.stringify(catchAcc) + "");
    }
    return undefined;
  }
  updateAutoState() {
    let v0 = false;
    if (this.serverChecked) {
      v0 = this.serverHasSub;
    } else if (this.serverFailed) {
      v0 = this.clientHasSub;
    }
    if (this.autoSubscribed !== v0) {
      this.autoSubscribed = v0;
    }
  }
  async doFinishPurchase(p0, p1, p2) {
    if (p1) {
      if (!p2) {
        return undefined;
      }
      try {
        await iap.finishPurchase(this.context, {
          "productType": p0,
          "purchaseOrderId": p1,
          "purchaseToken": p2
        });
      } catch (catchAcc) {
        console.error(local_0_0, "finishPurchase failed: " + catchAcc.code + " " + catchAcc.message + "");
      }
    }
    return undefined;
  }
  async preorder(p0, p1) {
    let v3 /*BuildProfile*/, v4;
    if (p1 === undefined) {
      p1 = "";
    }
    try {
      v3 = BuildProfile.DEBUG ? "sandbox" : "production";
      v3 = p1 ? JSON.stringify({
        "callsign": this.callsign,
        "productId": p0,
        "redeemCode": p1,
        "env": v3
      }) : JSON.stringify({
        "callsign": this.callsign,
        "productId": p0,
        "env": v3
      });
      v3 = JSON.parse(await this.postJson("" + local_0_3 + "/preorder.php", v3));
      v4 = v3.orderNo || "";
      if (!v3.orderNo && !"" && v3.error) {
        v3 = v3.error;
        switch (v3) {
          case "code not found":
            this.showToast("兑换码不存在，请检查后重试");
            break;
          case "code already used":
          case "code reserved by another order":
            this.showToast("该兑换码已被使用");
            break;
          case "auto subscription active":
            this.autoSubscribed = true;
            this.showToast("您已订阅连续包月，可在订阅管理中查看");
            break;
          case "user not found":
            this.showToast("账号不存在");
            break;
        }
      }
      return v4;
    } catch (catchAcc) {
      console.error(local_0_0, "preorder error: " + JSON.stringify(catchAcc) + "");
      this.showToast("网络异常，请稍后重试");
      return "";
    }
  }
  postJson(p0, p1) {
    let acc;
    let local_1_0 = p0;
    let local_1_1 = p1;
    acc = new Promise(function (p0, p1) {
      let acc;
      let local_2_0 = p0;
      let local_2_2 = p1;
      let local_2_1 = http.createHttp();
      acc = local_2_1.request(local_1_0, {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json"
        },
        "extraData": local_1_1,
        "connectTimeout": 10000,
        "readTimeout": 15000
      }).then(function (p0) {
        local_2_0(p0.result);
        local_2_1.destroy();
      });
      acc.catch(function (p0) {
        local_2_2(p0);
        local_2_1.destroy();
      });
    });
    return acc;
  }
  async queryVipStatus() {
    let v4;
    try {
      v4 = JSON.parse(await this.postJson("" + local_0_3 + "/status.php", JSON.stringify({
        "callsign": this.callsign
      })));
      this.isVip = v4.vip === true;
      this.expireTime = v4.expire || "";
      this.isForever = this.expireTime >= "2099";
      this.serverHasSub = v4.autoActive === true;
      this.serverChecked = true;
      this.everAuto = v4.everAuto === true;
      this.updateAutoState();
    } catch (catchAcc) {
      console.error(local_0_0, "queryVipStatus error: " + JSON.stringify(catchAcc) + "");
      this.serverFailed = true;
      this.updateAutoState();
    }
    return undefined;
  }
  showToast(p0) {
    promptAction.showToast({
      "message": p0,
      "duration": 2000
    });
  }
  async redeem() {
    let v0, v3;
    if (this.busy || this.redeeming) {
      return undefined;
    }
    if (this.isForever) {
      this.showToast("您已是永久会员，无需兑换");
      return undefined;
    }
    if (!this.agreeTerms) {
      this.showToast("请先阅读并同意会员服务协议");
      return undefined;
    }
    v3 = this.redeemCode.trim().toUpperCase();
    if (!v3) {
      this.showToast("请输入兑换码");
      return undefined;
    }
    if (!this.callsign) {
      this.showToast("请先登录后再兑换");
      return undefined;
    }
    this.busy = true;
    this.redeeming = true;
    try {
      v3 = await this.preorder(local_0_4, v3);
      if (!v3) {
        this.busy = false;
        this.redeeming = false;
        this.busy = false;
        this.redeeming = false;
        return undefined;
      }
      v0 = await iap.createPurchase(this.context, {
        "productType": iap.ProductType.NONCONSUMABLE,
        "productId": local_0_4,
        "developerPayload": v3
      });
      await this.reportPurchaseData(v0.purchaseData, v3);
      this.redeemCode = "";
    } catch (catchAcc) {
      console.error(local_0_0, "redeem buy failed: " + catchAcc.code + " " + catchAcc.message + "");
      if (catchAcc.code === 1001860051 || catchAcc.code === 1001860001) {
        this.showToast("存在未完成的购买，正在为您补单...");
        await this.queryPurchases(iap.ProductType.NONCONSUMABLE);
      } else if (catchAcc.code !== 1001860056) {
        this.showToast("兑换未完成，请稍后重试");
      }
    } finally {
      this.busy = false;
      this.redeeming = false;
    }
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 14
      });
      Column.width("100%");
      Column.padding({
        "left": 16,
        "right": 16,
        "top": 6
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.padding(16);
      Row.borderRadius(16);
      Row.backgroundColor(local_1_0.isVip ? "#33FFD54F" : {
        "id": 16777258,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Row.border({
        "width": 1,
        "color": local_1_0.isVip ? "#FFD54F" : {
          "id": 16777261,
          "type": 10001,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        }
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 4
      });
      Column.alignItems(HorizontalAlign.Start);
      Column.layoutWeight(1);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.isForever ? "LDP FLY EFB 永久会员" : local_1_0.isVip ? "LDP FLY EFB 会员" : "尚未开通会员");
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor(local_1_0.isVip ? "#FFD54F" : {
        "id": 16777265,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.isForever ? "永久有效，感谢您的支持" : local_1_0.isVip ? "有效期至：" + local_1_0.expireTime + "" : "开通会员畅享全部高级功能");
      Text.fontSize(12);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create({
        "space": 4
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isVip) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("VIP");
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor("#FFD54F");
          }, Text);
          Text.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("刷新");
      Text.fontSize(13);
      Text.fontColor("#4D9EFF");
      Text.onClick(function () {
        local_1_0.queryVipStatus();
      });
    }, Text);
    Text.pop();
    Row.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("给自己一份约定，和 LDP FLY 一起飞向蓝天");
      Text.fontSize(13);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      If.create();
      if (local_1_0.loading && (v0 = 0, local_1_0.products.length === 0)) {
        local_1_0.ifElseBranchUpdateFunction(v0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("正在加载商品...");
            Text.fontSize(13);
            Text.fontColor({
              "id": 16777276,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.margin({
              "top": 10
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
      Column.width("100%");
      Column.borderRadius(16);
      Column.backgroundColor({
        "id": 16777258,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.border({
        "width": 1,
        "color": {
          "id": 16777261,
          "type": 10001,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        }
      });
      Column.clip(true);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_0.forEachUpdateFunction(p0, local_1_0.products, function (p0, p1) {
        let local_2_1 = p1;
        let local_2_0 = p0;
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Row.create();
          Row.width("100%");
          Row.padding({
            "left": 16,
            "right": 16,
            "top": 15,
            "bottom": 15
          });
          Row.onClick(function () {
            if (!local_1_0.busy) {
              local_1_0.buy(local_2_0);
            }
          });
        }, Row);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Column.create({
            "space": 4
          });
          Column.alignItems(HorizontalAlign.Start);
          Column.layoutWeight(1);
        }, Column);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Row.create({
            "space": 6
          });
          Row.alignItems(VerticalAlign.Center);
        }, Row);
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Text.create(local_2_0.name);
          Text.fontSize(16);
          Text.fontWeight(FontWeight.Medium);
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
          If.create();
          if (local_2_0.productId !== local_0_2) {
            local_1_0.ifElseBranchUpdateFunction(1, function () {});
          } else if (!local_1_0.everAuto) {
            local_1_0.ifElseBranchUpdateFunction(0, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create("首月特惠");
                Text.fontSize(10);
                Text.fontColor("#ffffff");
                Text.backgroundColor("#FF4D4F");
                Text.padding({
                  "left": 6,
                  "right": 6,
                  "top": 2,
                  "bottom": 2
                });
                Text.borderRadius(6);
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
          If.create();
          if (local_2_0.description) {
            local_1_0.ifElseBranchUpdateFunction(0, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(local_2_0.description);
                Text.fontSize(11);
                Text.fontColor({
                  "id": 16777276,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Text.maxLines(1);
                Text.textOverflow({
                  "overflow": TextOverflow.Ellipsis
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
          if (local_2_0.productId === local_0_2 && local_1_0.autoSubscribed) {
            local_1_0.ifElseBranchUpdateFunction(0, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create("已订阅");
                Text.fontSize(15);
                Text.fontWeight(FontWeight.Bold);
                Text.fontColor("#FFB300");
                Text.maxLines(1);
              }, Text);
              Text.pop();
            });
          } else if (local_2_0.productId !== local_0_2) {
            local_1_0.ifElseBranchUpdateFunction(2, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(local_2_0.price);
                Text.fontSize(16);
                Text.fontWeight(FontWeight.Bold);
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
          } else if (!local_1_0.everAuto) {
            local_1_0.ifElseBranchUpdateFunction(1, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Column.create({
                  "space": 2
                });
                Column.alignItems(HorizontalAlign.End);
              }, Column);
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(local_2_0.price);
                Text.fontSize(11);
                Text.fontColor({
                  "id": 16777276,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Text.decoration({
                  "type": TextDecorationType.LineThrough,
                  "color": {
                    "id": 16777276,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  }
                });
              }, Text);
              Text.pop();
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create("¥4.00 / 首月");
                Text.fontSize(16);
                Text.fontWeight(FontWeight.Bold);
                Text.fontColor("#FFB300");
              }, Text);
              Text.pop();
              Column.pop();
            });
          } else {
            local_1_0.ifElseBranchUpdateFunction(2, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Text.create(local_2_0.price);
                Text.fontSize(16);
                Text.fontWeight(FontWeight.Bold);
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
          }
        }, If);
        If.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_2_0.busy) {
            local_1_0.ifElseBranchUpdateFunction(0, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                LoadingProgress.create();
                LoadingProgress.width(20);
                LoadingProgress.height(20);
                LoadingProgress.margin({
                  "left": 10
                });
                LoadingProgress.color("#FF9800");
              }, LoadingProgress);
            });
          } else {
            local_1_0.ifElseBranchUpdateFunction(1, function () {});
          }
        }, If);
        If.pop();
        Row.pop();
        local_1_0.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_2_1 < local_1_0.products.length - 1) {
            local_1_0.ifElseBranchUpdateFunction(0, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Divider.create();
                Divider.strokeWidth(0.5);
                Divider.color({
                  "id": 16777261,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Divider.margin({
                  "left": 16,
                  "right": 16
                });
              }, Divider);
            });
          } else {
            local_1_0.ifElseBranchUpdateFunction(1, function () {});
          }
        }, If);
        If.pop();
      }, function (p0) {
        return p0.productId + (p0.busy ? "_busy" : "");
      }, true, false);
    }, ForEach);
    ForEach.pop();
    Column.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.padding({
        "left": 16,
        "right": 16,
        "top": 15,
        "bottom": 15
      });
      Row.borderRadius(16);
      Row.backgroundColor({
        "id": 16777258,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Row.border({
        "width": 1,
        "color": {
          "id": 16777261,
          "type": 10001,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        }
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("兑换码");
      Text.fontSize(15);
      Text.fontColor({
        "id": 16777265,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "text": local_1_0.redeemCode,
        "placeholder": "输入兑换码"
      });
      TextInput.fontSize(13);
      TextInput.height(36);
      TextInput.width(190);
      TextInput.borderRadius(10);
      TextInput.backgroundColor({
        "id": 16777258,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      TextInput.border({
        "width": 1,
        "color": {
          "id": 16777261,
          "type": 10001,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        }
      });
      TextInput.fontColor({
        "id": 16777265,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      TextInput.placeholderColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      TextInput.onChange(function (p0) {
        local_1_0.redeemCode = p0;
      });
    }, TextInput);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.redeeming) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            LoadingProgress.create();
            LoadingProgress.width(20);
            LoadingProgress.height(20);
            LoadingProgress.margin({
              "left": 10
            });
            LoadingProgress.color("#B8860B");
          }, LoadingProgress);
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("兑换");
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor("#4D9EFF");
            Text.margin({
              "left": 12
            });
            Text.onClick(function () {
              local_1_0.redeem();
            });
          }, Text);
          Text.pop();
        });
      }
    }, If);
    If.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("查看订阅详情");
      Text.fontSize(13);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.margin({
        "top": 4
      });
      Text.onClick(function () {
        local_1_0.openManagedSubscriptions();
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create({
        "space": 6
      });
      Row.justifyContent(FlexAlign.Center);
      Row.width("100%");
      Row.padding({
        "bottom": 8
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Checkbox.create({
        "name": "agreeTerms"
      });
      Checkbox.select(local_1_0.agreeTerms);
      Checkbox.selectedColor("#4D9EFF");
      Checkbox.width(18);
      Checkbox.height(18);
      Checkbox.onChange(function (p0) {
        local_1_0.agreeTerms = p0;
      });
    }, Checkbox);
    Checkbox.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("开通前请阅读并同意：");
      Text.fontSize(12);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("会员服务协议");
      Text.fontSize(12);
      Text.fontColor("#4D9EFF");
      Text.onClick(function () {
        router.pushUrl({
          "url": "pages/WebPage",
          "params": {
            "url": "https://system.ldpfly.cn/yszc/"
          }
        });
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("月卡/年卡到期后不会自动扣费；连续包月首月特惠仅限首次订阅，次月起按原价自动续费，取消后再次订阅将按原价扣费；永久会员一次购买终身有效。");
      Text.fontSize(11);
      Text.fontColor({
        "id": 16777276,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.padding({
        "left": 4,
        "right": 4,
        "bottom": 10
      });
    }, Text);
    Text.pop();
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
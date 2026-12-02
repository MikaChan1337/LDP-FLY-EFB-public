/*
* class name:L&entry/src/main/ets/pages/AccountPage&;
* Source code created from a .abc file.
*/
import authentication from "@hms:core.authentication";
import connection from "@ohos:net.connection";
import deviceInfo from "@ohos:deviceInfo";
import hilog from "@ohos:hilog";
import http from "@ohos:net.http";
import { loginComponentManager } from "@hms:core.account.LoginComponent";
import notificationManager from "@ohos:notificationManager";
import preferences from "@ohos:data.preferences";
import util from "@ohos:util";
export let ErrorCode;
ErrorCode = undefined;
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
class QuickLoginComponent extends ViewPU {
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
    v0.__quickLoginAnonymousPhone = new ObservedPropertySimplePU("", v0, "quickLoginAnonymousPhone");
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.quickLoginAnonymousPhone !== undefined) {
      this.quickLoginAnonymousPhone = p0.quickLoginAnonymousPhone;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__quickLoginAnonymousPhone.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__quickLoginAnonymousPhone.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get quickLoginAnonymousPhone() {
    return this.__quickLoginAnonymousPhone.get();
  }
  set quickLoginAnonymousPhone(p0) {
    this.__quickLoginAnonymousPhone.set(p0);
  }
  static getEntryName() {
    return "QuickLoginComponent";
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.backgroundColor({
        "id": 125829129,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0 /*QuickLoginButtonComponent*/;
      if (p1) {
        v0 = new QuickLoginButtonComponent(local_1_0, {
          "quickLoginAnonymousPhone": local_1_0.quickLoginAnonymousPhone
        }, undefined, p0, function () {}, {
          "page": "entry/src/main/ets/pages/AccountPage.ets",
          "line": 88,
          "col": 7
        });
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "quickLoginAnonymousPhone": local_1_0.quickLoginAnonymousPhone
          };
        };
      } else {
        local_1_0.updateStateVarsOfChildByElmtId(p0, {});
      }
    }, {
      "name": "QuickLoginButtonComponent"
    });
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
class QuickLoginButtonComponent extends ViewPU {
  static USER_AUTHENTICATION_PROTOCOL = "https://privacy.consumer.huawei.com/legal/id/authentication-terms.htm?code=CN&language=zh-CN";
  static USER_SERVICE_PROTOCOL = "https://captain1275.github.io";
  static PRIVACY_PROTOCOL = "https://captain1275.github.io";
  static USER_SERVICE_TAG = "用户服务协议";
  static PRIVACY_TAG = "隐私协议";
  static USER_AUTHENTICATION_TAG = "华为账号用户认证协议";
  constructor(p0, p1, p2, p3, p4, p5) {
    let local_2_0 = this;
    if (p3 === undefined) {
      p3 = -1;
    }
    if (p4 === undefined) {
      p4 = undefined;
    }
    local_2_0 = super(p0, p2, p3, p5);
    if (typeof p4 === "function") {
      local_2_0.paramsGenerator_ = p4;
    }
    local_2_0.logTag = "QuickLoginButtonComponent";
    local_2_0.domainId = 0;
    local_2_0.__quickLoginAnonymousPhone = new ObservedPropertySimplePU("", local_2_0, "quickLoginAnonymousPhone");
    local_2_0.__isCustomDialogOpen = new ObservedPropertySimplePU(false, local_2_0, "isCustomDialogOpen");
    local_2_0.__showLoginPanel = new ObservedPropertySimplePU(false, local_2_0, "showLoginPanel");
    local_2_0.__isSelected = new ObservedPropertySimplePU(false, local_2_0, "isSelected");
    local_2_0.__cid = new ObservedPropertySimplePU("", local_2_0, "cid");
    local_2_0.__password = new ObservedPropertySimplePU("", local_2_0, "password");
    local_2_0.__rememberPassword = new ObservedPropertySimplePU(false, local_2_0, "rememberPassword");
    local_2_0.__flightTime = new ObservedPropertySimplePU(0, local_2_0, "flightTime");
    local_2_0.__atcTime = new ObservedPropertySimplePU(0, local_2_0, "atcTime");
    local_2_0.__permissions = new ObservedPropertyObjectPU([], local_2_0, "permissions");
    local_2_0.__userQQ = new ObservedPropertySimplePU("", local_2_0, "userQQ");
    local_2_0.__userNickname = new ObservedPropertySimplePU("", local_2_0, "userNickname");
    local_2_0.__isHuaweiLoggedIn = new ObservedPropertySimplePU(false, local_2_0, "isHuaweiLoggedIn");
    local_2_0.__huaweiNickname = new ObservedPropertySimplePU("", local_2_0, "huaweiNickname");
    local_2_0.__showHuaweiLoginDialog = new ObservedPropertySimplePU(false, local_2_0, "showHuaweiLoginDialog");
    local_2_0.privacyText = [{
      "text": "已阅读并同意",
      "type": loginComponentManager.TextType.PLAIN_TEXT
    }, {
      "text": "《用户服务协议》",
      "tag": QuickLoginButtonComponent.USER_SERVICE_TAG,
      "type": loginComponentManager.TextType.RICH_TEXT
    }, {
      "text": "、",
      "type": loginComponentManager.TextType.PLAIN_TEXT
    }, {
      "text": "《隐私协议》",
      "tag": QuickLoginButtonComponent.PRIVACY_TAG,
      "type": loginComponentManager.TextType.RICH_TEXT
    }, {
      "text": "和",
      "type": loginComponentManager.TextType.PLAIN_TEXT
    }, {
      "text": "《华为账号用户认证协议》",
      "tag": QuickLoginButtonComponent.USER_AUTHENTICATION_TAG,
      "type": loginComponentManager.TextType.RICH_TEXT
    }, {
      "text": "。",
      "type": loginComponentManager.TextType.PLAIN_TEXT
    }];
    local_2_0.controller = new loginComponentManager.LoginWithHuaweiIDButtonController().setAgreementStatus(loginComponentManager.AgreementStatus.NOT_ACCEPTED).onClickLoginWithHuaweiIDButton(function (p0, p1) {
      local_2_0.handleLoginWithHuaweiIDButton(p0, p1);
    }).onClickEvent(function (p0, p1) {
      if (p0) {
        local_2_0.dealAllError(p0);
        return;
      }
      hilog.info(local_2_0.domainId, local_2_0.logTag, "onClickEvent clickEvent: " + p1 + "");
      return;
    });
    local_2_0.agreementDialog = new CustomDialogController({
      "builder": function () {
        let acc = new AgreementDialog(local_2_0, {
          "privacyText": local_2_0.privacyText,
          "cancel": function () {
            local_2_0.agreementDialog.close();
            local_2_0.controller.setAgreementStatus(loginComponentManager.AgreementStatus.NOT_ACCEPTED);
          },
          "confirm": function () {
            local_2_0.agreementDialog.close();
            local_2_0.isSelected = true;
            local_2_0.controller.setAgreementStatus(loginComponentManager.AgreementStatus.ACCEPTED);
            local_2_0.controller.continueLogin(function (p0) {
              if (p0) {
                hilog.error(local_2_0.domainId, local_2_0.logTag, "Failed to login with agreementDialog. errCode is " + p0.code + ", errMessage is " + p0.message + "");
              } else {
                hilog.info(local_2_0.domainId, local_2_0.logTag, "Succeeded in clicking agreementDialog continueLogin.");
              }
            });
          },
          "clickHyperlinkText": function (p0) {
            local_2_0.agreementDialog.close();
            local_2_0.jumpToPrivacyWebView(p0);
          }
        }, undefined, -1, function () {}, {
          "page": "entry/src/main/ets/pages/AccountPage.ets",
          "line": 171,
          "col": 14
        });
        acc.setController(local_2_0.agreementDialog);
        ViewPU.create(acc);
        acc.paramsGenerator_ = function () {
          return {
            "privacyText": local_2_0.privacyText,
            "cancel": function () {
              local_2_0.agreementDialog.close();
              local_2_0.controller.setAgreementStatus(loginComponentManager.AgreementStatus.NOT_ACCEPTED);
            },
            "confirm": function () {
              local_2_0.agreementDialog.close();
              local_2_0.isSelected = true;
              local_2_0.controller.setAgreementStatus(loginComponentManager.AgreementStatus.ACCEPTED);
              local_2_0.controller.continueLogin(function (p0) {
                if (p0) {
                  hilog.error(local_2_0.domainId, local_2_0.logTag, "Failed to login with agreementDialog. errCode is " + p0.code + ", errMessage is " + p0.message + "");
                } else {
                  hilog.info(local_2_0.domainId, local_2_0.logTag, "Succeeded in clicking agreementDialog continueLogin.");
                }
              });
            },
            "clickHyperlinkText": function (p0) {
              local_2_0.agreementDialog.close();
              local_2_0.jumpToPrivacyWebView(p0);
            }
          };
        };
      },
      "autoCancel": false,
      "alignment": DialogAlignment.Center
    }, local_2_0);
    local_2_0.customDialog = new CustomDialogController({
      "builder": function () {
        let v0 /*CustomAgreementDialog*/ = new CustomAgreementDialog(local_2_0, {
          "privacyText": [{
            "text": "已阅读并同意",
            "type": loginComponentManager.TextType.PLAIN_TEXT
          }, {
            "text": "《用户服务协议》",
            "tag": QuickLoginButtonComponent.USER_SERVICE_TAG,
            "type": loginComponentManager.TextType.RICH_TEXT
          }, {
            "text": "、",
            "type": loginComponentManager.TextType.PLAIN_TEXT
          }, {
            "text": "《隐私协议》",
            "tag": QuickLoginButtonComponent.PRIVACY_TAG,
            "type": loginComponentManager.TextType.RICH_TEXT
          }, {
            "text": "。",
            "type": loginComponentManager.TextType.PLAIN_TEXT
          }],
          "cancel": function () {
            local_2_0.customDialog.close();
            local_2_0.isCustomDialogOpen = false;
          },
          "confirm": function () {
            local_2_0.customDialog.close();
            local_2_0.isCustomDialogOpen = false;
            local_2_0.isSelected = true;
            local_2_0.showLoginPanel = true;
          },
          "clickHyperlinkText": function (p0) {
            local_2_0.customDialog.close();
            if (p0 === QuickLoginButtonComponent.USER_SERVICE_TAG) {
              hilog.info(local_2_0.domainId, local_2_0.logTag, "User service agreement clicked.");
              local_2_0.jumpToCustomProtocol(QuickLoginButtonComponent.USER_SERVICE_PROTOCOL);
            } else if (p0 === QuickLoginButtonComponent.PRIVACY_TAG) {
              hilog.info(local_2_0.domainId, local_2_0.logTag, "Privacy policy clicked.");
              local_2_0.jumpToCustomProtocol(QuickLoginButtonComponent.PRIVACY_PROTOCOL);
            }
          }
        }, undefined, -1, function () {}, {
          "page": "entry/src/main/ets/pages/AccountPage.ets",
          "line": 201,
          "col": 14
        });
        v0.setController(local_2_0.customDialog);
        ViewPU.create(v0);
        v0.paramsGenerator_ = function () {
          return {
            "privacyText": [{
              "text": "已阅读并同意",
              "type": loginComponentManager.TextType.PLAIN_TEXT
            }, {
              "text": "《用户服务协议》",
              "tag": QuickLoginButtonComponent.USER_SERVICE_TAG,
              "type": loginComponentManager.TextType.RICH_TEXT
            }, {
              "text": "、",
              "type": loginComponentManager.TextType.PLAIN_TEXT
            }, {
              "text": "《隐私协议》",
              "tag": QuickLoginButtonComponent.PRIVACY_TAG,
              "type": loginComponentManager.TextType.RICH_TEXT
            }, {
              "text": "。",
              "type": loginComponentManager.TextType.PLAIN_TEXT
            }],
            "cancel": function () {
              local_2_0.customDialog.close();
              local_2_0.isCustomDialogOpen = false;
            },
            "confirm": function () {
              local_2_0.customDialog.close();
              local_2_0.isCustomDialogOpen = false;
              local_2_0.isSelected = true;
              local_2_0.showLoginPanel = true;
            },
            "clickHyperlinkText": function (p0) {
              local_2_0.customDialog.close();
              if (p0 === QuickLoginButtonComponent.USER_SERVICE_TAG) {
                hilog.info(local_2_0.domainId, local_2_0.logTag, "User service agreement clicked.");
                local_2_0.jumpToCustomProtocol(QuickLoginButtonComponent.USER_SERVICE_PROTOCOL);
              } else if (p0 === QuickLoginButtonComponent.PRIVACY_TAG) {
                hilog.info(local_2_0.domainId, local_2_0.logTag, "Privacy policy clicked.");
                local_2_0.jumpToCustomProtocol(QuickLoginButtonComponent.PRIVACY_PROTOCOL);
              }
            }
          };
        };
      },
      "autoCancel": false,
      "alignment": DialogAlignment.Center
    }, local_2_0);
    local_2_0.huaweiAgreementDialog = new CustomDialogController({
      "builder": function () {
        let acc = new HuaweiAgreementDialog(local_2_0, {
          "privacyText": local_2_0.privacyText,
          "cancel": function () {
            local_2_0.huaweiAgreementDialog.close();
            local_2_0.showHuaweiLoginDialog = false;
          },
          "confirm": function () {
            local_2_0.huaweiAgreementDialog.close();
            local_2_0.showHuaweiLoginDialog = false;
            local_2_0.isSelected = true;
            local_2_0.loginWithHuaweiAccount();
          },
          "clickHyperlinkText": function (p0) {
            local_2_0.huaweiAgreementDialog.close();
            local_2_0.showHuaweiLoginDialog = false;
            local_2_0.jumpToPrivacyWebView(p0);
          }
        }, undefined, -1, function () {}, {
          "page": "entry/src/main/ets/pages/AccountPage.ets",
          "line": 253,
          "col": 14
        });
        acc.setController(local_2_0.huaweiAgreementDialog);
        ViewPU.create(acc);
        acc.paramsGenerator_ = function () {
          return {
            "privacyText": local_2_0.privacyText,
            "cancel": function () {
              local_2_0.huaweiAgreementDialog.close();
              local_2_0.showHuaweiLoginDialog = false;
            },
            "confirm": function () {
              local_2_0.huaweiAgreementDialog.close();
              local_2_0.showHuaweiLoginDialog = false;
              local_2_0.isSelected = true;
              local_2_0.loginWithHuaweiAccount();
            },
            "clickHyperlinkText": function (p0) {
              local_2_0.huaweiAgreementDialog.close();
              local_2_0.showHuaweiLoginDialog = false;
              local_2_0.jumpToPrivacyWebView(p0);
            }
          };
        };
      },
      "autoCancel": false,
      "alignment": DialogAlignment.Center
    }, local_2_0);
    local_2_0.setInitiallyProvidedValue(p1);
    local_2_0.finalizeConstruction();
    return local_2_0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.logTag !== undefined) {
      this.logTag = p0.logTag;
    }
    if (p0.domainId !== undefined) {
      this.domainId = p0.domainId;
    }
    if (p0.quickLoginAnonymousPhone !== undefined) {
      this.quickLoginAnonymousPhone = p0.quickLoginAnonymousPhone;
    }
    if (p0.isCustomDialogOpen !== undefined) {
      this.isCustomDialogOpen = p0.isCustomDialogOpen;
    }
    if (p0.showLoginPanel !== undefined) {
      this.showLoginPanel = p0.showLoginPanel;
    }
    if (p0.isSelected !== undefined) {
      this.isSelected = p0.isSelected;
    }
    if (p0.cid !== undefined) {
      this.cid = p0.cid;
    }
    if (p0.password !== undefined) {
      this.password = p0.password;
    }
    if (p0.rememberPassword !== undefined) {
      this.rememberPassword = p0.rememberPassword;
    }
    if (p0.flightTime !== undefined) {
      this.flightTime = p0.flightTime;
    }
    if (p0.atcTime !== undefined) {
      this.atcTime = p0.atcTime;
    }
    if (p0.permissions !== undefined) {
      this.permissions = p0.permissions;
    }
    if (p0.userQQ !== undefined) {
      this.userQQ = p0.userQQ;
    }
    if (p0.userNickname !== undefined) {
      this.userNickname = p0.userNickname;
    }
    if (p0.isHuaweiLoggedIn !== undefined) {
      this.isHuaweiLoggedIn = p0.isHuaweiLoggedIn;
    }
    if (p0.huaweiNickname !== undefined) {
      this.huaweiNickname = p0.huaweiNickname;
    }
    if (p0.showHuaweiLoginDialog !== undefined) {
      this.showHuaweiLoginDialog = p0.showHuaweiLoginDialog;
    }
    if (p0.privacyText !== undefined) {
      this.privacyText = p0.privacyText;
    }
    if (p0.controller !== undefined) {
      this.controller = p0.controller;
    }
    if (p0.agreementDialog !== undefined) {
      this.agreementDialog = p0.agreementDialog;
    }
    if (p0.customDialog !== undefined) {
      this.customDialog = p0.customDialog;
    }
    if (p0.huaweiAgreementDialog !== undefined) {
      this.huaweiAgreementDialog = p0.huaweiAgreementDialog;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__quickLoginAnonymousPhone.purgeDependencyOnElmtId(p0);
    this.__isCustomDialogOpen.purgeDependencyOnElmtId(p0);
    this.__showLoginPanel.purgeDependencyOnElmtId(p0);
    this.__isSelected.purgeDependencyOnElmtId(p0);
    this.__cid.purgeDependencyOnElmtId(p0);
    this.__password.purgeDependencyOnElmtId(p0);
    this.__rememberPassword.purgeDependencyOnElmtId(p0);
    this.__flightTime.purgeDependencyOnElmtId(p0);
    this.__atcTime.purgeDependencyOnElmtId(p0);
    this.__permissions.purgeDependencyOnElmtId(p0);
    this.__userQQ.purgeDependencyOnElmtId(p0);
    this.__userNickname.purgeDependencyOnElmtId(p0);
    this.__isHuaweiLoggedIn.purgeDependencyOnElmtId(p0);
    this.__huaweiNickname.purgeDependencyOnElmtId(p0);
    this.__showHuaweiLoginDialog.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__quickLoginAnonymousPhone.aboutToBeDeleted();
    this.__isCustomDialogOpen.aboutToBeDeleted();
    this.__showLoginPanel.aboutToBeDeleted();
    this.__isSelected.aboutToBeDeleted();
    this.__cid.aboutToBeDeleted();
    this.__password.aboutToBeDeleted();
    this.__rememberPassword.aboutToBeDeleted();
    this.__flightTime.aboutToBeDeleted();
    this.__atcTime.aboutToBeDeleted();
    this.__permissions.aboutToBeDeleted();
    this.__userQQ.aboutToBeDeleted();
    this.__userNickname.aboutToBeDeleted();
    this.__isHuaweiLoggedIn.aboutToBeDeleted();
    this.__huaweiNickname.aboutToBeDeleted();
    this.__showHuaweiLoginDialog.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get quickLoginAnonymousPhone() {
    return this.__quickLoginAnonymousPhone.get();
  }
  set quickLoginAnonymousPhone(p0) {
    this.__quickLoginAnonymousPhone.set(p0);
  }
  get isCustomDialogOpen() {
    return this.__isCustomDialogOpen.get();
  }
  set isCustomDialogOpen(p0) {
    this.__isCustomDialogOpen.set(p0);
  }
  get showLoginPanel() {
    return this.__showLoginPanel.get();
  }
  set showLoginPanel(p0) {
    this.__showLoginPanel.set(p0);
  }
  get isSelected() {
    return this.__isSelected.get();
  }
  set isSelected(p0) {
    this.__isSelected.set(p0);
  }
  get cid() {
    return this.__cid.get();
  }
  set cid(p0) {
    this.__cid.set(p0);
  }
  get password() {
    return this.__password.get();
  }
  set password(p0) {
    this.__password.set(p0);
  }
  get rememberPassword() {
    return this.__rememberPassword.get();
  }
  set rememberPassword(p0) {
    this.__rememberPassword.set(p0);
  }
  get flightTime() {
    return this.__flightTime.get();
  }
  set flightTime(p0) {
    this.__flightTime.set(p0);
  }
  get atcTime() {
    return this.__atcTime.get();
  }
  set atcTime(p0) {
    this.__atcTime.set(p0);
  }
  get permissions() {
    return this.__permissions.get();
  }
  set permissions(p0) {
    this.__permissions.set(p0);
  }
  get userQQ() {
    return this.__userQQ.get();
  }
  set userQQ(p0) {
    this.__userQQ.set(p0);
  }
  get userNickname() {
    return this.__userNickname.get();
  }
  set userNickname(p0) {
    this.__userNickname.set(p0);
  }
  get isHuaweiLoggedIn() {
    return this.__isHuaweiLoggedIn.get();
  }
  set isHuaweiLoggedIn(p0) {
    this.__isHuaweiLoggedIn.set(p0);
  }
  get huaweiNickname() {
    return this.__huaweiNickname.get();
  }
  set huaweiNickname(p0) {
    this.__huaweiNickname.set(p0);
  }
  get showHuaweiLoginDialog() {
    return this.__showHuaweiLoginDialog.get();
  }
  set showHuaweiLoginDialog(p0) {
    this.__showHuaweiLoginDialog.set(p0);
  }
  aboutToAppear() {
    this.checkHuaweiLoginStatus();
  }
  async checkHuaweiLoginStatus() {
    let v0, v5;
    try {
      v5 = await preferences.getPreferences(getContext(this), "AppPreferences");
      if (await v5.get("huaweiLoggedIn", false)) {
        v0 = await v5.get("huaweiNickname", "");
        if (v0) {
          this.isHuaweiLoggedIn = true;
          this.huaweiNickname = v0;
        }
      }
    } catch (catchAcc) {
      hilog.error(this.domainId, this.logTag, "Failed to check Huawei login status: " + catchAcc + "");
    }
    return undefined;
  }
  async loginWithHuaweiAccount() {
    let v0, v5 /*hilog*/, v6 /*authentication*/;
    try {
      v5 = new authentication.HuaweiIDProvider().createAuthorizationWithHuaweiIDRequest();
      v5.scopes = ["profile"];
      v5.permissions = ["serviceauthcode"];
      v5.forceAuthorization = true;
      v5.state = util.generateRandomUUID();
      v0 = await new authentication.AuthenticationController(this.getUIContext().getHostContext()).executeRequest(v5);
      v6 = v0;
      if (v0.state && v5.state !== v0.state) {
        hilog.error(this.domainId, this.logTag, "Failed to authorize. The state is different, response state: " + v0.state + "");
        this.showToast("授权状态异常，请重试");
        return undefined;
      }
      hilog.info(this.domainId, this.logTag, "Succeeded in Huawei account authentication.");
      v5 = v6?.data;
      v6 = v5?.nickName;
      v5 = v5?.avatarUri;
      if (v6) {
        this.huaweiNickname = v6;
      }
      if (!v5) {
        v5 = "";
      }
      await this.saveHuaweiLoginInfoAndRestart(this.huaweiNickname, v5);
    } catch (catchAcc) {
      this.dealHuaweiAuthError(catchAcc);
    }
    return undefined;
  }
  async saveHuaweiLoginInfoAndRestart(p0, p1) {
    let v0;
    let local_2_0 = this;
    try {
      v0 = await preferences.getPreferences(getContext(local_2_0), "AppPreferences");
      await v0.put("userLoggedIn", false);
      await v0.delete("userNickname");
      await v0.delete("userQQ");
      await v0.delete("userFlightTime");
      await v0.delete("userAtcTime");
      await v0.delete("userPermissions");
      await v0.put("huaweiLoggedIn", true);
      await v0.put("huaweiNickname", p0);
      if (p1) {
        await v0.put("huaweiAvatar", p1);
      }
      await v0.flush();
      hilog.info(local_2_0.domainId, local_2_0.logTag, "Huawei login info saved: " + p0 + "");
      local_2_0.showToast("华为账号登录成功，正在加载应用...");
      setTimeout(function () {
        local_2_0.restartApp();
      }, 1500);
    } catch (catchAcc) {
      hilog.error(local_2_0.domainId, local_2_0.logTag, "Failed to save Huawei login info: " + catchAcc + "");
      local_2_0.showToast("登录失败，请重试");
    }
    return undefined;
  }
  async logoutHuaweiAccount() {
    let v0;
    let local_2_0 = this;
    try {
      v0 = await preferences.getPreferences(getContext(local_2_0), "AppPreferences");
      await v0.put("huaweiLoggedIn", false);
      await v0.delete("huaweiNickname");
      await v0.delete("huaweiAvatar");
      await v0.flush();
      local_2_0.isHuaweiLoggedIn = false;
      local_2_0.huaweiNickname = "";
      local_2_0.showToast("已退出华为账号登录");
      setTimeout(function () {
        local_2_0.restartApp();
      }, 500);
    } catch (catchAcc) {
      hilog.error(local_2_0.domainId, local_2_0.logTag, "Failed to logout Huawei account: " + catchAcc + "");
    }
    return undefined;
  }
  dealHuaweiAuthError(p0) {
    hilog.error(this.domainId, this.logTag, "Failed to obtain userInfo. Code: " + p0.code + ", message: " + p0.message + "");
    switch (p0.code) {
      case ErrorCode.ERROR_CODE_LOGIN_OUT:
        this.showToast("用户未登录华为账号，请登录华为账号并重试");
        break;
      case ErrorCode.ERROR_CODE_NETWORK_ERROR:
        this.showToast("网络异常，请检查当前网络状态并重试");
        break;
      case ErrorCode.ERROR_CODE_USER_CANCEL:
        hilog.info(this.domainId, this.logTag, "User cancelled authorization");
        break;
      case ErrorCode.ERROR_CODE_SYSTEM_SERVICE:
        this.showToast("系统服务异常，请稍后重试");
        break;
      case ErrorCode.ERROR_CODE_REQUEST_REFUSE:
        hilog.info(this.domainId, this.logTag, "Duplicate request, ignoring");
        break;
      default:
        this.showToast("获取用户信息失败，请稍后重试");
    }
  }
  showToast(p0) {
    try {
      this.getUIContext().getPromptAction().showToast({
        "message": p0,
        "duration": 2000
      });
    } catch (catchAcc) {
      hilog.error(this.domainId, this.logTag, "showToast args errCode is " + catchAcc.code + ", errMessage is " + catchAcc.message + "");
    }
  }
  jumpToPrivacyWebView(p0) {
    let v0 /*QuickLoginButtonComponent*/;
    let local_2_0 = this;
    try {
      if (!connection.hasDefaultNetSync()) {
        local_2_0.showToast("服务或网络异常，请稍后重试");
        return;
      }
      v0 = "";
      switch (p0) {
        case QuickLoginButtonComponent.USER_AUTHENTICATION_TAG:
          v0 = QuickLoginButtonComponent.USER_AUTHENTICATION_PROTOCOL;
          break;
        case QuickLoginButtonComponent.USER_SERVICE_TAG:
          v0 = QuickLoginButtonComponent.USER_SERVICE_PROTOCOL;
          break;
        case QuickLoginButtonComponent.PRIVACY_TAG:
          v0 = QuickLoginButtonComponent.PRIVACY_PROTOCOL;
          break;
      }
      local_2_0.getUIContext().getRouter().pushUrl({
        "url": "pages/WebPage",
        "params": {
          "isFromDialog": true,
          "url": v0
        }
      }, function (p0) {
        if (p0) {
          hilog.error(local_2_0.domainId, local_2_0.logTag, "Failed to jumpToPrivacyWebView, errCode is " + p0.code + ", errMessage is " + p0.message + "");
        }
      });
      return;
    } catch (catchAcc) {
      hilog.error(0, "testTag", "Failed to hasDefaultNetSync, errCode is " + catchAcc.code + ", errMessage is " + catchAcc.message + "");
      v0 = "";
      switch (p0) {
        case QuickLoginButtonComponent.USER_AUTHENTICATION_TAG:
          v0 = QuickLoginButtonComponent.USER_AUTHENTICATION_PROTOCOL;
          break;
        case QuickLoginButtonComponent.USER_SERVICE_TAG:
          v0 = QuickLoginButtonComponent.USER_SERVICE_PROTOCOL;
          break;
        case QuickLoginButtonComponent.PRIVACY_TAG:
          v0 = QuickLoginButtonComponent.PRIVACY_PROTOCOL;
          break;
      }
      local_2_0.getUIContext().getRouter().pushUrl({
        "url": "pages/WebPage",
        "params": {
          "isFromDialog": true,
          "url": v0
        }
      }, function (p0) {
        if (p0) {
          hilog.error(local_2_0.domainId, local_2_0.logTag, "Failed to jumpToPrivacyWebView, errCode is " + p0.code + ", errMessage is " + p0.message + "");
        }
      });
      return;
    }
  }
  jumpToCustomProtocol(p0) {
    let local_2_0 = this;
    try {
      if (!connection.hasDefaultNetSync()) {
        local_2_0.showToast("服务或网络异常，请稍后重试");
        return;
      }
      local_2_0.getUIContext().getRouter().pushUrl({
        "url": "pages/WebPage",
        "params": {
          "isFromDialog": true,
          "url": p0
        }
      }, function (p0) {
        if (p0) {
          hilog.error(local_2_0.domainId, local_2_0.logTag, "Failed to jumpToCustomProtocol, errCode is " + p0.code + ", errMessage is " + p0.message + "");
        }
      });
      return;
    } catch (catchAcc) {
      hilog.error(0, "testTag", "Failed to hasDefaultNetSync, errCode is " + catchAcc.code + ", errMessage is " + catchAcc.message + "");
      local_2_0.getUIContext().getRouter().pushUrl({
        "url": "pages/WebPage",
        "params": {
          "isFromDialog": true,
          "url": p0
        }
      }, function (p0) {
        if (p0) {
          hilog.error(local_2_0.domainId, local_2_0.logTag, "Failed to jumpToCustomProtocol, errCode is " + p0.code + ", errMessage is " + p0.message + "");
        }
      });
      return;
    }
  }
  getUserInfo() {
    let acc;
    let local_2_1 = this;
    let local_2_0 = new authentication.HuaweiIDProvider().createAuthorizationWithHuaweiIDRequest();
    local_2_0.scopes = ["profile"];
    local_2_0.permissions = ["serviceauthcode"];
    local_2_0.forceAuthorization = true;
    local_2_0.state = util.generateRandomUUID();
    try {
      acc = new authentication.AuthenticationController(local_2_1.getUIContext().getHostContext()).executeRequest(local_2_0).then(function (p0) {
        let v0, v1 /*hilog*/;
        if (p0.state && local_2_0.state !== p0.state) {
          hilog.error(0, "testTag", "Failed to authorize. The state is different, response state: " + p0.state + "");
          return;
        }
        hilog.info(0, "testTag", "Succeeded in authentication.");
        v0 = p0?.data;
        v1 = v0?.nickName;
        if (v1) {
          local_2_1.userNickname = v1;
        }
        if (v0 != null) {}
        return;
      });
      acc.catch(function (p0) {
        local_2_1.dealAllError(p0);
      });
    } catch (catchAcc) {
      local_2_1.dealAllError(catchAcc);
    }
  }
  dealAllError(p0) {
    hilog.error(this.domainId, this.logTag, "Failed to login, errorCode is " + p0.code + ", errorMessage is " + p0.message + "");
    switch (p0.code) {
      case ErrorCode.ERROR_CODE_LOGIN_OUT:
        this.showToast("华为账号未登录，请重试");
        break;
      case ErrorCode.ERROR_CODE_NETWORK_ERROR:
        this.getUIContext().showAlertDialog({
          "message": "网络未连接，请检查网络设置。",
          "offset": {
            "dx": 0,
            "dy": -12
          },
          "alignment": DialogAlignment.Bottom,
          "autoCancel": false,
          "confirm": {
            "value": "知道了",
            "action": function () {}
          }
        });
        break;
      case ErrorCode.ERROR_CODE_INTERNAL_ERROR:
        this.showToast("服务或网络异常，请稍后重试");
        break;
      case ErrorCode.ERROR_CODE_USER_CANCEL:
        hilog.info(this.domainId, this.logTag, "User cancelled authorization");
        break;
      case ErrorCode.ERROR_CODE_SYSTEM_SERVICE:
        this.showToast("系统服务异常，请稍后重试");
        break;
      case ErrorCode.ERROR_CODE_REQUEST_REFUSE:
        hilog.info(this.domainId, this.logTag, "Duplicate request, ignoring");
        break;
      default:
        if (p0.code !== ErrorCode.ERROR_CODE_AGREEMENT_STATUS_NOT_ACCEPTED) {
          if (p0.code === ErrorCode.ERROR_CODE_NOT_SUPPORTED) {
            this.showToast("该scopes或permissions不支持");
          } else if (p0.code === ErrorCode.ERROR_CODE_PARAMETER_ERROR) {
            this.showToast("参数错误");
          } else {
            this.showToast("服务或网络异常，请稍后重试");
          }
        }
    }
  }
  handleLoginWithHuaweiIDButton(p0, p1) {
    if (p0) {
      hilog.error(this.domainId, this.logTag, "Failed to login with LoginWithHuaweiIDButton. errCode is " + p0.code + ", errMessage is " + p0.message + "");
      switch (p0.code) {
        case ErrorCode.ERROR_CODE_NETWORK_ERROR:
          this.getUIContext().showAlertDialog({
            "message": "网络未连接，请检查网络设置。",
            "offset": {
              "dx": 0,
              "dy": -12
            },
            "alignment": DialogAlignment.Bottom,
            "autoCancel": false,
            "confirm": {
              "value": "知道了",
              "action": function () {}
            }
          });
          break;
        case ErrorCode.ERROR_CODE_AGREEMENT_STATUS_NOT_ACCEPTED:
          this.agreementDialog.open();
          break;
        case ErrorCode.ERROR_CODE_LOGIN_OUT:
          this.showToast("华为账号未登录，请重试");
          break;
        case ErrorCode.ERROR_CODE_NOT_SUPPORTED:
          this.showToast("该scopes或permissions不支持");
          break;
        case ErrorCode.ERROR_CODE_PARAMETER_ERROR:
          this.showToast("参数错误");
          break;
        default:
          this.showToast("服务或网络异常，请稍后重试");
      }
      return;
    }
    try {
      if (!this.isSelected) {
        this.agreementDialog.open();
      } else if (p1) {
        hilog.info(this.domainId, this.logTag, "Succeeded in clicking LoginWithHuaweiIDButton.");
        this.getUserInfo();
      }
    } catch (catchAcc) {
      hilog.error(this.domainId, this.logTag, "Failed to login with LoginWithHuaweiIDButton, errCode: " + catchAcc.code + ", errMessage: " + catchAcc.message + "");
      this.getUIContext().showAlertDialog({
        "message": "服务或网络异常，请稍后重试",
        "offset": {
          "dx": 0,
          "dy": -12
        },
        "alignment": DialogAlignment.Bottom,
        "autoCancel": false,
        "confirm": {
          "value": "知道了",
          "action": function () {}
        }
      });
    }
    return;
  }
  async handleLdpFlyAdsLogin() {
    let v0, v5 /*http*/, v48, acc;
    hilog.info(this.domainId, this.logTag, "LDP FLY ADS login with CID: " + this.cid + "");
    if (this.cid && (acc = !this.password, this.password)) {
      try {
        v5 = http.createHttp();
        v48 = {
          "method": http.RequestMethod.POST,
          "header": {
            "Content-Type": "application/json"
          },
          "extraData": null
        };
        v48.extraData = JSON.stringify({
          "callsign": this.cid,
          "password": this.password,
          "deviceInfo": {
            "marketName": deviceInfo.marketName,
            "osFullName": deviceInfo.osFullName,
            "productModel": deviceInfo.productModel,
            "deviceType": deviceInfo.deviceType,
            "manufacture": deviceInfo.manufacture,
            "distributionOSName": deviceInfo.distributionOSName,
            "distributionOSVersion": deviceInfo.distributionOSVersion,
            "brand": deviceInfo.brand,
            "productSeries": deviceInfo.productSeries,
            "productModelAlias": deviceInfo.productModelAlias,
            "softwareModel": deviceInfo.softwareModel,
            "hardwareModel": deviceInfo.hardwareModel,
            "serial": deviceInfo.serial,
            "bootloaderVersion": deviceInfo.bootloaderVersion,
            "abiList": deviceInfo.abiList,
            "securityPatchTag": deviceInfo.securityPatchTag,
            "displayVersion": deviceInfo.displayVersion,
            "incrementalVersion": deviceInfo.incrementalVersion,
            "osReleaseType": deviceInfo.osReleaseType,
            "majorVersion": deviceInfo.majorVersion,
            "seniorVersion": deviceInfo.seniorVersion,
            "featureVersion": deviceInfo.featureVersion,
            "buildVersion": deviceInfo.buildVersion,
            "sdkApiVersion": deviceInfo.sdkApiVersion,
            "firstApiVersion": deviceInfo.firstApiVersion,
            "versionId": deviceInfo.versionId,
            "buildType": deviceInfo.buildType,
            "buildUser": deviceInfo.buildUser,
            "buildHost": deviceInfo.buildHost,
            "buildTime": deviceInfo.buildTime,
            "buildRootHash": deviceInfo.buildRootHash,
            "udid": deviceInfo.udid,
            "distributionOSApiVersion": deviceInfo.distributionOSApiVersion,
            "distributionOSApiName": deviceInfo.distributionOSApiName,
            "distributionOSReleaseType": deviceInfo.distributionOSReleaseType,
            "odid": deviceInfo.ODID,
            "diskSN": deviceInfo.diskSN,
            "performanceClass": deviceInfo.performanceClass,
            "chipType": deviceInfo.chipType,
            "bootCount": deviceInfo.bootCount
          }
        });
        v0 = await v5.request("https://system.ldpfly.cn/hmos/login.php", v48);
        if (v0.responseCode !== 200) {
          this.showToast("服务器错误: " + v0.responseCode + "");
          hilog.error(this.domainId, this.logTag, "Server responded with code: " + v0.responseCode + "");
          return undefined;
        }
        if (v0.result) {
          acc = JSON.parse(v0.result);
          v5 = acc;
          if (acc.status !== "success") {
            this.showToast(acc.message || "登录失败");
            hilog.info(this.domainId, this.logTag, "Login failed for CID: " + this.cid + "");
          } else if (acc.data) {
            this.showLoginPanel = false;
            hilog.info(this.domainId, this.logTag, "User " + this.cid + " logged in successfully. QQ: " + acc.data.qq + "");
            this.flightTime = acc.data.flight_hours || 0;
            this.atcTime = acc.data.control_hours || 0;
            this.userQQ = (acc.data.qq === null || acc.data.qq === undefined ? undefined : acc.data.qq.toString())
              || "";
            this.userNickname = acc.data.callsign;
            this.uploadPushTokenWithCallsign(acc.data.callsign);
            acc = acc.data.permission;
            v5 = v5.data.permission;
            this.permissions = this.convertPermissionToRoles(acc ? v5 : 0);
            await this.saveLdpUserInfoAndRestart();
          } else {
            this.showToast("服务器返回数据格式错误");
            hilog.error(this.domainId, this.logTag, "Server response missing data field");
          }
        } else {
          this.showToast("网络连接错误，请检查网络设置");
          hilog.error(this.domainId, this.logTag, "No response data received from server");
        }
      } catch (catchAcc) {
        if (catchAcc.code && catchAcc.message) {
          hilog.error(this.domainId, this.logTag, "HarmonyOS network error: " + JSON.stringify(catchAcc) + "");
          if (catchAcc.code === 2800102) {
            this.showToast("网络不可用，请检查网络设置");
          } else {
            this.showToast("网络错误: " + catchAcc.message + "");
          }
        } else {
          hilog.error(this.domainId, this.logTag, "General error: " + JSON.stringify(catchAcc) + "");
          this.showToast("网络连接错误，请检查网络设置");
        }
      }
    } else {
      this.showToast("请输入CID和密码");
    }
    return undefined;
  }
  async saveLdpUserInfoAndRestart() {
    let v0, acc;
    let local_2_0 = this;
    try {
      v0 = await preferences.getPreferences(getContext(local_2_0), "AppPreferences");
      await v0.put("huaweiLoggedIn", false);
      await v0.delete("huaweiNickname");
      await v0.delete("huaweiAvatar");
      await v0.put("userLoggedIn", true);
      await v0.put("userNickname", local_2_0.userNickname);
      await v0.put("userQQ", local_2_0.userQQ);
      await v0.put("userFlightTime", local_2_0.flightTime);
      await v0.put("userAtcTime", local_2_0.atcTime);
      await v0.put("userPermissions", JSON.stringify(local_2_0.permissions));
      acc = new Date().toLocaleString("zh-CN", {
        "year": "numeric",
        "month": "2-digit",
        "day": "2-digit",
        "hour": "2-digit",
        "minute": "2-digit",
        "second": "2-digit"
      });
      await v0.put("loginTime", acc);
      await v0.flush();
      hilog.info(local_2_0.domainId, local_2_0.logTag, "LDP user login saved, will restart app");
      local_2_0.showToast("登录成功，正在加载应用...");
      setTimeout(function () {
        local_2_0.restartApp();
      }, 1500);
    } catch (catchAcc) {
      hilog.error(local_2_0.domainId, local_2_0.logTag, "Failed to save LDP user info: " + catchAcc + "");
      local_2_0.showToast("登录失败，请重试");
    }
    return undefined;
  }
  uploadPushTokenWithCallsign(p0) {
    let v0 /*hilog*/, v3, acc;
    let local_2_1 = this;
    let local_2_0 = p0;
    v0 = http.createHttp();
    v3 = AppStorage.get("push_token") || "";
    if (!v3) {
      hilog.warn(local_2_1.domainId, local_2_1.logTag, "No push token available for binding");
      return;
    }
    v0 = v0.request("https://system.ldpfly.cn/hmos/pushtoken.php", {
      "method": http.RequestMethod.POST,
      "header": {
        "Content-Type": "application/json",
        "Device-ID": deviceInfo.productModel || "unknown"
      },
      "extraData": JSON.stringify({
        "token": v3,
        "deviceModel": deviceInfo.marketName || "unknown",
        "callsign": local_2_0
      })
    });
    acc = v0.then(function (p0) {
      hilog.info(local_2_1.domainId, local_2_1.logTag, "Push token bound to " + local_2_0 + ": " + p0.responseCode + "");
    });
    acc.catch(function (p0) {
      hilog.error(local_2_1.domainId, local_2_1.logTag, "Failed to bind push token: " + p0.message + "");
    });
    return;
  }
  openNotificationSettings() {
    let local_2_0;
    let local_2_1 = this;
    try {
      local_2_0 = local_2_1.getUIContext().getHostContext();
      notificationManager.isNotificationEnabled().then(function (p0) {
        if (!p0) {
          notificationManager.openNotificationSettingsWithResult(local_2_0).then(function () {
            local_2_1.showToast("通知设置已更新");
          }).catch(function (p0) {
            hilog.error(local_2_1.domainId, local_2_1.logTag, "打开通知设置失败: " + p0.message + "");
          });
        } else {
          local_2_1.showToast("通知已开启");
        }
      });
    } catch (catchAcc) {
      hilog.error(local_2_1.domainId, local_2_1.logTag, "检查通知状态失败: " + catchAcc.message + "");
    }
  }
  convertPermissionToRoles(p0) {
    let v0 = [];
    if (p0 & 1) {
      v0.push("Pilot");
    }
    if (p0 & 2) {
      v0.push("ATC");
    }
    if (p0 & 4) {
      v0.push("Admin");
    }
    if (v0.length === 0) {
      v0.push("User");
    }
    return v0;
  }
  restartApp() {
    try {
      this.getUIContext().getRouter().clear();
      this.getUIContext().getRouter().replaceUrl({
        "url": "pages/Index"
      });
    } catch (catchAcc) {
      hilog.error(this.domainId, this.logTag, "Failed to restart app: " + catchAcc + "");
      this.showToast("应用重启失败，请手动重启");
    }
  }
  loginSheetBuilder(p0) {
    let local_2_0 = this;
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding(24);
      Column.backgroundColor({
        "id": 125830234,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
    }, Column);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Text.create("LDP FLY ADS 鸿蒙账号登录");
      Text.fontSize({
        "id": 125829675,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontWeight(FontWeight.Bold);
      Text.margin({
        "bottom": 12
      });
    }, Text);
    Text.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.justifyContent(FlexAlign.Center);
      Row.alignItems(VerticalAlign.Center);
      Row.height(15);
      Row.margin({
        "bottom": 12
      });
    }, Row);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Text.create("本应用仅为模拟飞行爱好者使用，非此用户无需登录");
      Text.fontSize({
        "id": 125829688,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontColor({
        "id": 125829216,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.textAlign(TextAlign.Center);
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    Row.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.margin({
        "bottom": 16
      });
    }, Column);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Text.create("CID");
      Text.fontSize({
        "id": 125829685,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontColor({
        "id": 125829216,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
      Text.margin({
        "bottom": 8
      });
    }, Text);
    Text.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": "请输入CID",
        "text": local_2_0.cid
      });
      TextInput.onChange(function (p0) {
        local_2_0.cid = p0;
      });
      TextInput.width("100%");
      TextInput.height(40);
      TextInput.backgroundColor({
        "id": 125829510,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      TextInput.borderRadius(8);
      TextInput.padding({
        "left": 12,
        "right": 12
      });
    }, TextInput);
    Column.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.margin({
        "bottom": 16
      });
    }, Column);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Text.create("密码");
      Text.fontSize({
        "id": 125829685,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontColor({
        "id": 125829216,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.width("100%");
      Text.margin({
        "bottom": 8
      });
    }, Text);
    Text.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": "请输入密码",
        "text": local_2_0.password
      });
      TextInput.onChange(function (p0) {
        local_2_0.password = p0;
      });
      TextInput.type(InputType.Password);
      TextInput.width("100%");
      TextInput.height(40);
      TextInput.backgroundColor({
        "id": 125829510,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      TextInput.borderRadius(8);
      TextInput.padding({
        "left": 12,
        "right": 12
      });
    }, TextInput);
    Column.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.margin({
        "bottom": 24
      });
    }, Row);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Text.create("忘记密码");
      Text.fontSize({
        "id": 125829685,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontColor({
        "id": 125829231,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.onClick(function () {
        hilog.info(local_2_0.domainId, local_2_0.logTag, "Forgot password clicked");
        local_2_0.showToast("请发送邮件至support@ldpfly.cn重置密码");
      });
    }, Text);
    Text.pop();
    Row.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("登录", {
        "type": ButtonType.Normal
      });
      Button.onClick(function () {
        local_2_0.handleLdpFlyAdsLogin();
      });
      Button.width("100%");
      Button.height(40);
      Button.backgroundColor("#1e88e5");
      Button.fontColor({
        "id": 125829213,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.borderRadius(8);
      Button.margin({
        "bottom": 16
      });
    }, Button);
    Button.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("取消", {
        "type": ButtonType.Normal
      });
      Button.onClick(function () {
        local_2_0.showLoginPanel = false;
        hilog.info(local_2_0.domainId, local_2_0.logTag, "User cancelled login via cancel button.");
        local_2_0.showToast("取消登录");
      });
      Button.width("100%");
      Button.height(40);
      Button.backgroundColor({
        "id": 125829510,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.borderRadius(8);
    }, Button);
    Button.pop();
    Column.pop();
  }
  initialRender() {
    let local_2_0 = this;
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.justifyContent(FlexAlign.SpaceBetween);
      Column.constraintSize({
        "minHeight": "100%"
      });
      Column.width("100%");
      Column.height("100%");
      Column.backgroundColor({
        "id": 125829129,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.bindSheet({
        "value": local_2_0.showLoginPanel,
        "changeEvent": function (p0) {
          local_2_0.showLoginPanel = p0;
        }
      }, {
        "builder": function () {
          local_2_0.loginSheetBuilder();
        }
      }, {
        "preferType": SheetType.CENTER,
        "detents": [SheetSize.MEDIUM, SheetSize.LARGE],
        "blurStyle": BlurStyle.Thick,
        "showClose": true,
        "title": {
          "title": "LDP FLY EFB"
        }
      });
    }, Column);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
    }, Column);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "top": 60
      });
    }, Column);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Image.create({
        "id": 16777365,
        "type": 20000,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Image.width(80);
      Image.height(80);
      Image.borderRadius(16);
      Image.draggable(false);
      Image.copyOption(CopyOptions.None);
      Image.onComplete(function () {
        hilog.info(local_2_0.domainId, local_2_0.logTag, "appIcon loading success.");
      });
      Image.onError(function () {
        hilog.error(local_2_0.domainId, local_2_0.logTag, "appIcon loading fail.");
      });
    }, Image);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Text.create({
        "id": 16777216,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontFamily({
        "id": 125829695,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontWeight(FontWeight.Bold);
      Text.fontSize({
        "id": 125829674,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.maxLines(1);
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.constraintSize({
        "maxWidth": "100%"
      });
      Text.margin({
        "top": 16
      });
    }, Text);
    Text.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Text.create("专为鸿蒙生态打造的模拟飞行电子飞行包EFB");
      Text.fontSize({
        "id": 125829685,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontColor({
        "id": 125829216,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontFamily({
        "id": 125829694,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontWeight(FontWeight.Regular);
      Text.constraintSize({
        "maxWidth": "100%"
      });
      Text.textAlign(TextAlign.Center);
      Text.margin({
        "top": 8,
        "bottom": 32
      });
    }, Text);
    Text.pop();
    Column.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      If.create();
      if (local_2_0.quickLoginAnonymousPhone && (v0 = 0, local_2_0.quickLoginAnonymousPhone.length > 0)) {
        local_2_0.ifElseBranchUpdateFunction(v0, function () {
          local_2_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.margin({
              "top": 32,
              "bottom": 32
            });
          }, Column);
          local_2_0.observeComponentCreation2(function (p0, p1) {
            Text.create(local_2_0.quickLoginAnonymousPhone);
            Text.fontSize(32);
            Text.fontColor({
              "id": 125829210,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.fontFamily({
              "id": 125829695,
              "type": 10003,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.fontWeight(FontWeight.Bold);
            Text.lineHeight(40);
            Text.textAlign(TextAlign.Center);
            Text.maxLines(1);
            Text.constraintSize({
              "maxWidth": "100%",
              "minHeight": 40
            });
          }, Text);
          Text.pop();
          local_2_0.observeComponentCreation2(function (p0, p1) {
            Text.create("华为账号绑定号码");
            Text.fontSize({
              "id": 125829685,
              "type": 10002,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.fontColor({
              "id": 125829216,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.fontFamily({
              "id": 125829694,
              "type": 10003,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.fontWeight(FontWeight.Regular);
            Text.lineHeight(19);
            Text.textAlign(TextAlign.Center);
            Text.maxLines(1);
            Text.constraintSize({
              "maxWidth": "100%"
            });
            Text.margin({
              "top": 8
            });
          }, Text);
          Text.pop();
          Column.pop();
        });
      } else {
        local_2_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_2_0.isHuaweiLoggedIn && local_2_0.huaweiNickname) {
        local_2_0.ifElseBranchUpdateFunction(0, function () {
          local_2_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
            Column.margin({
              "bottom": 12
            });
          }, Column);
          local_2_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.width("80%");
            Row.justifyContent(FlexAlign.SpaceBetween);
            Row.margin({
              "bottom": 12
            });
          }, Row);
          local_2_0.observeComponentCreation2(function (p0, p1) {
            Text.create("欢迎，" + local_2_0.huaweiNickname + "");
            Text.fontSize(14);
            Text.fontColor({
              "id": 125829210,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.layoutWeight(1);
          }, Text);
          Text.pop();
          local_2_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("退出");
            Button.fontSize(12);
            Button.height(28);
            Button.padding({
              "left": 12,
              "right": 12
            });
            Button.backgroundColor({
              "id": 125829510,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Button.onClick(function () {
              local_2_0.logoutHuaweiAccount();
            });
          }, Button);
          Button.pop();
          Row.pop();
          Column.pop();
        });
      } else {
        local_2_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "left": 24,
        "right": 24
      });
      Column.margin({
        "top": 16
      });
    }, Column);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (!local_2_0.isHuaweiLoggedIn) {
        local_2_0.ifElseBranchUpdateFunction(0, function () {
          local_2_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("100%");
          }, Column);
          local_2_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithChild({
              "type": ButtonType.Normal,
              "stateEffect": true
            });
            Button.backgroundColor("#CE0E2D");
            Button.borderRadius(24);
            Button.height(40);
            Button.width("80%");
            Button.margin({
              "bottom": 12
            });
            Button.onClick(function () {
              hilog.info(local_2_0.domainId, local_2_0.logTag, "click Huawei account login button.");
              if (!local_2_0.isSelected) {
                local_2_0.huaweiAgreementDialog.open();
                local_2_0.showHuaweiLoginDialog = true;
              } else {
                local_2_0.loginWithHuaweiAccount();
              }
            });
          }, Button);
          local_2_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.alignItems(VerticalAlign.Center);
          }, Row);
          local_2_0.observeComponentCreation2(function (p0, p1) {
            Image.create({
              "id": 16777356,
              "type": 20000,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Image.width(24);
            Image.height(24);
            Image.objectFit(ImageFit.Contain);
            Image.margin({
              "right": 8
            });
          }, Image);
          local_2_0.observeComponentCreation2(function (p0, p1) {
            Text.create("华为账号登录");
            Text.fontColor({
              "id": 125829213,
              "type": 10001,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.fontFamily({
              "id": 125829695,
              "type": 10003,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.fontWeight(FontWeight.Medium);
            Text.fontSize({
              "id": 125829682,
              "type": 10002,
              "params": [],
              "bundleName": "com.example.ldpflyefb",
              "moduleName": "entry"
            });
            Text.focusable(true);
            Text.focusOnTouch(true);
            Text.textOverflow({
              "overflow": TextOverflow.Ellipsis
            });
            Text.maxLines(1);
          }, Text);
          Text.pop();
          Row.pop();
          Button.pop();
          Column.pop();
        });
      } else {
        local_2_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithChild({
        "type": ButtonType.Normal,
        "stateEffect": true
      });
      Button.backgroundColor("#1e88e5");
      Button.borderRadius(24);
      Button.height(40);
      Button.width("80%");
      Button.margin({
        "top": local_2_0.isHuaweiLoggedIn ? 0 : 12
      });
      Button.onClick(function () {
        hilog.info(local_2_0.domainId, local_2_0.logTag, "click LDP FLY ADS login button.");
        if (!local_2_0.isSelected) {
          local_2_0.customDialog.open();
          local_2_0.isCustomDialogOpen = true;
        } else {
          local_2_0.showLoginPanel = true;
        }
      });
    }, Button);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Text.create("LDP FLY ADS 鸿蒙账号登录");
      Text.fontColor({
        "id": 125829213,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontFamily({
        "id": 125829695,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontWeight(FontWeight.Medium);
      Text.fontSize({
        "id": 125829682,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.focusable(true);
      Text.focusOnTouch(true);
      Text.textOverflow({
        "overflow": TextOverflow.Ellipsis
      });
      Text.maxLines(1);
    }, Text);
    Text.pop();
    Button.pop();
    Column.pop();
    Column.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.alignItems(VerticalAlign.Top);
      Row.width("100%");
      Row.padding({
        "left": 24,
        "right": 24
      });
      Row.margin({
        "top": 24,
        "bottom": 24
      });
    }, Row);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
    }, Row);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Checkbox.create({
        "name": "privacyCheckbox",
        "group": "privacyCheckboxGroup"
      });
      Checkbox.width(20);
      Checkbox.height(20);
      Checkbox.focusable(true);
      Checkbox.focusOnTouch(true);
      Checkbox.margin({
        "top": 0
      });
      Checkbox.select(local_2_0.isSelected);
      Checkbox.onChange(function (p0) {
        if (p0) {
          local_2_0.isSelected = true;
          local_2_0.controller.setAgreementStatus(loginComponentManager.AgreementStatus.ACCEPTED);
        } else {
          local_2_0.isSelected = false;
          local_2_0.controller.setAgreementStatus(loginComponentManager.AgreementStatus.NOT_ACCEPTED);
        }
        hilog.info(local_2_0.domainId, local_2_0.logTag, "agreementChecked: " + p0 + "");
      });
    }, Checkbox);
    Checkbox.pop();
    Row.pop();
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.margin({
        "left": 12
      });
      Row.layoutWeight(1);
      Row.constraintSize({
        "minHeight": 24
      });
    }, Row);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      Text.create();
      Text.width("100%");
    }, Text);
    local_2_0.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_2_0.forEachUpdateFunction(p0, local_2_0.privacyText, function (p0) {
        let local_3_0 = p0;
        local_2_0.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_3_0?.type !== loginComponentManager.TextType.PLAIN_TEXT) {
            if (local_3_0?.type !== loginComponentManager.TextType.RICH_TEXT) {
              local_2_0.ifElseBranchUpdateFunction(2, function () {});
            } else if (local_3_0?.text) {
              local_2_0.ifElseBranchUpdateFunction(1, function () {
                local_2_0.observeComponentCreation2(function (p0, p1) {
                  Span.create(local_3_0?.text);
                  Span.fontColor({
                    "id": 125829231,
                    "type": 10001,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Span.fontFamily({
                    "id": 125829695,
                    "type": 10003,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Span.fontWeight(FontWeight.Medium);
                  Span.fontSize({
                    "id": 125829686,
                    "type": 10002,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Span.onClick(function () {
                    hilog.info(local_2_0.domainId, local_2_0.logTag, "click privacy text tag: " + local_3_0.tag + "");
                    switch (local_3_0.tag) {
                      case QuickLoginButtonComponent.USER_AUTHENTICATION_TAG:
                        local_2_0.jumpToPrivacyWebView(local_3_0.tag);
                        break;
                      case QuickLoginButtonComponent.USER_SERVICE_TAG:
                        local_2_0.jumpToCustomProtocol(QuickLoginButtonComponent.USER_SERVICE_PROTOCOL);
                        break;
                      case QuickLoginButtonComponent.PRIVACY_TAG:
                        local_2_0.jumpToCustomProtocol(QuickLoginButtonComponent.PRIVACY_PROTOCOL);
                        break;
                    }
                  });
                }, Span);
              });
            } else {
              local_2_0.ifElseBranchUpdateFunction(2, function () {});
            }
          } else if (local_3_0?.text) {
            local_2_0.ifElseBranchUpdateFunction(0, function () {
              local_2_0.observeComponentCreation2(function (p0, p1) {
                Span.create(local_3_0?.text);
                Span.fontColor({
                  "id": 125829216,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontFamily({
                  "id": 125829694,
                  "type": 10003,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontWeight(FontWeight.Regular);
                Span.fontSize({
                  "id": 125829686,
                  "type": 10002,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
              }, Span);
            });
          } else if (local_3_0?.type !== loginComponentManager.TextType.RICH_TEXT) {
            local_2_0.ifElseBranchUpdateFunction(2, function () {});
          } else if (local_3_0?.text) {
            local_2_0.ifElseBranchUpdateFunction(1, function () {
              local_2_0.observeComponentCreation2(function (p0, p1) {
                Span.create(local_3_0?.text);
                Span.fontColor({
                  "id": 125829231,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontFamily({
                  "id": 125829695,
                  "type": 10003,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontWeight(FontWeight.Medium);
                Span.fontSize({
                  "id": 125829686,
                  "type": 10002,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.onClick(function () {
                  hilog.info(local_2_0.domainId, local_2_0.logTag, "click privacy text tag: " + local_3_0.tag + "");
                  switch (local_3_0.tag) {
                    case QuickLoginButtonComponent.USER_AUTHENTICATION_TAG:
                      local_2_0.jumpToPrivacyWebView(local_3_0.tag);
                      break;
                    case QuickLoginButtonComponent.USER_SERVICE_TAG:
                      local_2_0.jumpToCustomProtocol(QuickLoginButtonComponent.USER_SERVICE_PROTOCOL);
                      break;
                    case QuickLoginButtonComponent.PRIVACY_TAG:
                      local_2_0.jumpToCustomProtocol(QuickLoginButtonComponent.PRIVACY_PROTOCOL);
                      break;
                  }
                });
              }, Span);
            });
          } else {
            local_2_0.ifElseBranchUpdateFunction(2, function () {});
          }
        }, If);
        If.pop();
      }, function (p0) {
        return p0.text.toString();
      }, false, false);
    }, ForEach);
    ForEach.pop();
    Text.pop();
    Row.pop();
    Row.pop();
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
export class AgreementDialog extends ViewPU {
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
    v0.logTag = "AgreementDialog";
    v0.domainId = 0;
    v0.dialogController = undefined;
    v0.cancel = function () {};
    v0.confirm = function () {};
    v0.clickHyperlinkText = function (p0) {};
    v0.privacyText = [];
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.logTag !== undefined) {
      this.logTag = p0.logTag;
    }
    if (p0.domainId !== undefined) {
      this.domainId = p0.domainId;
    }
    if (p0.dialogController !== undefined) {
      this.dialogController = p0.dialogController;
    }
    if (p0.cancel !== undefined) {
      this.cancel = p0.cancel;
    }
    if (p0.confirm !== undefined) {
      this.confirm = p0.confirm;
    }
    if (p0.clickHyperlinkText !== undefined) {
      this.clickHyperlinkText = p0.clickHyperlinkText;
    }
    if (p0.privacyText !== undefined) {
      this.privacyText = p0.privacyText;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {}
  aboutToBeDeleted() {
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  setController(p0) {
    this.dialogController = p0;
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.backgroundColor({
        "id": 125830234,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.padding({
        "left": 16,
        "right": 16
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.alignItems(VerticalAlign.Center);
      Row.constraintSize({
        "minHeight": 56,
        "maxWidth": 400
      });
      Row.margin({
        "left": {
          "id": 125829724,
          "type": 10002,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "right": {
          "id": 125829724,
          "type": 10002,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        }
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("用户协议与隐私条款");
      Text.id("loginPanel_agreement_dialog_privacy_title");
      Text.maxFontSize({
        "id": 125829676,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.minFontSize({
        "id": 125829684,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontFamily({
        "id": 125829695,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontWeight(FontWeight.Bold);
      Text.textAlign(TextAlign.Center);
      Text.textOverflow({
        "overflow": TextOverflow.Ellipsis
      });
      Text.maxLines(2);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create();
      Text.width("100%");
      Text.textOverflow({
        "overflow": TextOverflow.Ellipsis
      });
      Text.maxLines(10);
      Text.textAlign(TextAlign.Start);
      Text.focusable(true);
      Text.focusOnTouch(true);
      Text.padding({
        "left": 24,
        "right": 24
      });
    }, Text);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_0.forEachUpdateFunction(p0, local_1_0.privacyText, function (p0) {
        let local_2_0 = p0;
        local_1_0.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_2_0?.type !== loginComponentManager.TextType.PLAIN_TEXT) {
            if (local_2_0?.type !== loginComponentManager.TextType.RICH_TEXT) {
              local_1_0.ifElseBranchUpdateFunction(2, function () {});
            } else if (local_2_0?.text) {
              local_1_0.ifElseBranchUpdateFunction(1, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Span.create(local_2_0?.text);
                  Span.fontSize({
                    "id": 125829684,
                    "type": 10002,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Span.fontColor("#CE0E2D");
                  Span.fontFamily({
                    "id": 125829695,
                    "type": 10003,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Span.fontWeight(FontWeight.Medium);
                  Span.onClick(function () {
                    hilog.info(local_1_0.domainId, local_1_0.logTag, "click privacy text tag: " + local_2_0.tag + "");
                    if (local_2_0.tag) {
                      local_1_0.clickHyperlinkText(local_2_0.tag);
                    }
                  });
                }, Span);
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(2, function () {});
            }
          } else if (local_2_0?.text) {
            local_1_0.ifElseBranchUpdateFunction(0, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Span.create(local_2_0?.text);
                Span.fontSize({
                  "id": 125829684,
                  "type": 10002,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontColor({
                  "id": 125829210,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontFamily({
                  "id": 125829694,
                  "type": 10003,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontWeight(FontWeight.Regular);
              }, Span);
            });
          } else if (local_2_0?.type !== loginComponentManager.TextType.RICH_TEXT) {
            local_1_0.ifElseBranchUpdateFunction(2, function () {});
          } else if (local_2_0?.text) {
            local_1_0.ifElseBranchUpdateFunction(1, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Span.create(local_2_0?.text);
                Span.fontSize({
                  "id": 125829684,
                  "type": 10002,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontColor("#CE0E2D");
                Span.fontFamily({
                  "id": 125829695,
                  "type": 10003,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontWeight(FontWeight.Medium);
                Span.onClick(function () {
                  hilog.info(local_1_0.domainId, local_1_0.logTag, "click privacy text tag: " + local_2_0.tag + "");
                  if (local_2_0.tag) {
                    local_1_0.clickHyperlinkText(local_2_0.tag);
                  }
                });
              }, Span);
            });
          } else {
            local_1_0.ifElseBranchUpdateFunction(2, function () {});
          }
        }, If);
        If.pop();
      }, function (p0) {
        return p0.text.toString();
      }, false, false);
    }, ForEach);
    ForEach.pop();
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Flex.create({
        "direction": FlexDirection.Row
      });
      Flex.margin({
        "top": 8,
        "left": {
          "id": 125829747,
          "type": 10002,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "right": {
          "id": 125829747,
          "type": 10002,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "bottom": 16
      });
    }, Flex);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("取消", {
        "type": ButtonType.Capsule,
        "stateEffect": true
      });
      Button.id("loginPanel_agreement_cancel_btn");
      Button.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontSize({
        "id": 125829681,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontFamily({
        "id": 125829695,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.backgroundColor(Color.Transparent);
      Button.fontWeight(FontWeight.Medium);
      Button.focusable(true);
      Button.focusOnTouch(true);
      Button.constraintSize({
        "minHeight": 40,
        "maxWidth": 400
      });
      Button.width("50%");
      Button.onClick(function () {
        hilog.info(local_1_0.domainId, local_1_0.logTag, "AgreementDialog cancel.");
        local_1_0.cancel();
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("同意并登录", {
        "type": ButtonType.Capsule,
        "stateEffect": true
      });
      Button.id("loginPanel_agreement_dialog_huawei_id_login_btn");
      Button.fontColor(Color.White);
      Button.backgroundColor("#CE0E2D");
      Button.fontSize({
        "id": 125829681,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontFamily({
        "id": 125829695,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontWeight(FontWeight.Medium);
      Button.focusable(true);
      Button.focusOnTouch(true);
      Button.constraintSize({
        "minHeight": 40,
        "maxWidth": 400
      });
      Button.width("50%");
      Button.onClick(function () {
        hilog.info(local_1_0.domainId, local_1_0.logTag, "AgreementDialog confirm.");
        local_1_0.confirm();
      });
    }, Button);
    Button.pop();
    Flex.pop();
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
}
export class CustomAgreementDialog extends ViewPU {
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
    v0.logTag = "CustomAgreementDialog";
    v0.domainId = 0;
    v0.dialogController = undefined;
    v0.cancel = function () {};
    v0.confirm = function () {};
    v0.clickHyperlinkText = function (p0) {};
    v0.privacyText = [];
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.logTag !== undefined) {
      this.logTag = p0.logTag;
    }
    if (p0.domainId !== undefined) {
      this.domainId = p0.domainId;
    }
    if (p0.dialogController !== undefined) {
      this.dialogController = p0.dialogController;
    }
    if (p0.cancel !== undefined) {
      this.cancel = p0.cancel;
    }
    if (p0.confirm !== undefined) {
      this.confirm = p0.confirm;
    }
    if (p0.clickHyperlinkText !== undefined) {
      this.clickHyperlinkText = p0.clickHyperlinkText;
    }
    if (p0.privacyText !== undefined) {
      this.privacyText = p0.privacyText;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {}
  aboutToBeDeleted() {
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  setController(p0) {
    this.dialogController = p0;
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.backgroundColor({
        "id": 125830234,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.padding({
        "left": 16,
        "right": 16
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.alignItems(VerticalAlign.Center);
      Row.constraintSize({
        "minHeight": 56,
        "maxWidth": 400
      });
      Row.margin({
        "left": {
          "id": 125829724,
          "type": 10002,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "right": {
          "id": 125829724,
          "type": 10002,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        }
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("用户协议与隐私条款");
      Text.id("custom_loginPanel_agreement_dialog_privacy_title");
      Text.maxFontSize({
        "id": 125829676,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.minFontSize({
        "id": 125829684,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontFamily({
        "id": 125829695,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontWeight(FontWeight.Bold);
      Text.textAlign(TextAlign.Center);
      Text.textOverflow({
        "overflow": TextOverflow.Ellipsis
      });
      Text.maxLines(2);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create();
      Text.width("100%");
      Text.textOverflow({
        "overflow": TextOverflow.Ellipsis
      });
      Text.maxLines(10);
      Text.textAlign(TextAlign.Start);
      Text.focusable(true);
      Text.focusOnTouch(true);
      Text.padding({
        "left": 24,
        "right": 24
      });
    }, Text);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_0.forEachUpdateFunction(p0, local_1_0.privacyText, function (p0) {
        let local_2_0 = p0;
        local_1_0.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_2_0?.type !== loginComponentManager.TextType.PLAIN_TEXT) {
            if (local_2_0?.type !== loginComponentManager.TextType.RICH_TEXT) {
              local_1_0.ifElseBranchUpdateFunction(2, function () {});
            } else if (local_2_0?.text) {
              local_1_0.ifElseBranchUpdateFunction(1, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Span.create(local_2_0?.text);
                  Span.fontSize({
                    "id": 125829684,
                    "type": 10002,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Span.fontColor("#1e88e5");
                  Span.fontFamily({
                    "id": 125829695,
                    "type": 10003,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Span.fontWeight(FontWeight.Medium);
                  Span.onClick(function () {
                    hilog.info(local_1_0.domainId, local_1_0.logTag, "click privacy text tag: " + local_2_0.tag + "");
                    if (local_2_0.tag) {
                      local_1_0.clickHyperlinkText(local_2_0.tag);
                    }
                  });
                }, Span);
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(2, function () {});
            }
          } else if (local_2_0?.text) {
            local_1_0.ifElseBranchUpdateFunction(0, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Span.create(local_2_0?.text);
                Span.fontSize({
                  "id": 125829684,
                  "type": 10002,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontColor({
                  "id": 125829210,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontFamily({
                  "id": 125829694,
                  "type": 10003,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontWeight(FontWeight.Regular);
              }, Span);
            });
          } else if (local_2_0?.type !== loginComponentManager.TextType.RICH_TEXT) {
            local_1_0.ifElseBranchUpdateFunction(2, function () {});
          } else if (local_2_0?.text) {
            local_1_0.ifElseBranchUpdateFunction(1, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Span.create(local_2_0?.text);
                Span.fontSize({
                  "id": 125829684,
                  "type": 10002,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontColor("#1e88e5");
                Span.fontFamily({
                  "id": 125829695,
                  "type": 10003,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontWeight(FontWeight.Medium);
                Span.onClick(function () {
                  hilog.info(local_1_0.domainId, local_1_0.logTag, "click privacy text tag: " + local_2_0.tag + "");
                  if (local_2_0.tag) {
                    local_1_0.clickHyperlinkText(local_2_0.tag);
                  }
                });
              }, Span);
            });
          } else {
            local_1_0.ifElseBranchUpdateFunction(2, function () {});
          }
        }, If);
        If.pop();
      }, function (p0) {
        return p0.text.toString();
      }, false, false);
    }, ForEach);
    ForEach.pop();
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Flex.create({
        "direction": FlexDirection.Row
      });
      Flex.margin({
        "top": 8,
        "left": {
          "id": 125829747,
          "type": 10002,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "right": {
          "id": 125829747,
          "type": 10002,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "bottom": 16
      });
    }, Flex);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("取消", {
        "type": ButtonType.Capsule,
        "stateEffect": true
      });
      Button.id("custom_loginPanel_agreement_cancel_btn");
      Button.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontSize({
        "id": 125829681,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontFamily({
        "id": 125829695,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.backgroundColor(Color.Transparent);
      Button.fontWeight(FontWeight.Medium);
      Button.focusable(true);
      Button.focusOnTouch(true);
      Button.constraintSize({
        "minHeight": 40,
        "maxWidth": 400
      });
      Button.width("50%");
      Button.onClick(function () {
        hilog.info(local_1_0.domainId, local_1_0.logTag, "CustomAgreementDialog cancel.");
        local_1_0.cancel();
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("同意并登录", {
        "type": ButtonType.Capsule,
        "stateEffect": true
      });
      Button.id("custom_loginPanel_agreement_dialog_login_btn");
      Button.fontColor(Color.White);
      Button.backgroundColor("#1e88e5");
      Button.fontSize({
        "id": 125829681,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontFamily({
        "id": 125829695,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontWeight(FontWeight.Medium);
      Button.focusable(true);
      Button.focusOnTouch(true);
      Button.constraintSize({
        "minHeight": 40,
        "maxWidth": 400
      });
      Button.width("50%");
      Button.onClick(function () {
        hilog.info(local_1_0.domainId, local_1_0.logTag, "CustomAgreementDialog confirm.");
        local_1_0.confirm();
      });
    }, Button);
    Button.pop();
    Flex.pop();
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
}
export class HuaweiAgreementDialog extends ViewPU {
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
    v0.logTag = "HuaweiAgreementDialog";
    v0.domainId = 0;
    v0.dialogController = undefined;
    v0.cancel = function () {};
    v0.confirm = function () {};
    v0.clickHyperlinkText = function (p0) {};
    v0.privacyText = [];
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.logTag !== undefined) {
      this.logTag = p0.logTag;
    }
    if (p0.domainId !== undefined) {
      this.domainId = p0.domainId;
    }
    if (p0.dialogController !== undefined) {
      this.dialogController = p0.dialogController;
    }
    if (p0.cancel !== undefined) {
      this.cancel = p0.cancel;
    }
    if (p0.confirm !== undefined) {
      this.confirm = p0.confirm;
    }
    if (p0.clickHyperlinkText !== undefined) {
      this.clickHyperlinkText = p0.clickHyperlinkText;
    }
    if (p0.privacyText !== undefined) {
      this.privacyText = p0.privacyText;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {}
  aboutToBeDeleted() {
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  setController(p0) {
    this.dialogController = p0;
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.backgroundColor({
        "id": 125830234,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Column.padding({
        "left": 16,
        "right": 16
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.alignItems(VerticalAlign.Center);
      Row.constraintSize({
        "minHeight": 56,
        "maxWidth": 400
      });
      Row.margin({
        "left": {
          "id": 125829724,
          "type": 10002,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "right": {
          "id": 125829724,
          "type": 10002,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        }
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("用户协议与隐私条款");
      Text.id("huawei_loginPanel_agreement_dialog_privacy_title");
      Text.maxFontSize({
        "id": 125829676,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.minFontSize({
        "id": 125829684,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontFamily({
        "id": 125829695,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontWeight(FontWeight.Bold);
      Text.textAlign(TextAlign.Center);
      Text.textOverflow({
        "overflow": TextOverflow.Ellipsis
      });
      Text.maxLines(2);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create();
      Text.width("100%");
      Text.textOverflow({
        "overflow": TextOverflow.Ellipsis
      });
      Text.maxLines(10);
      Text.textAlign(TextAlign.Start);
      Text.focusable(true);
      Text.focusOnTouch(true);
      Text.padding({
        "left": 24,
        "right": 24
      });
    }, Text);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_0.forEachUpdateFunction(p0, local_1_0.privacyText, function (p0) {
        let local_2_0 = p0;
        local_1_0.observeComponentCreation2(function (p0, p1) {
          If.create();
          if (local_2_0?.type !== loginComponentManager.TextType.PLAIN_TEXT) {
            if (local_2_0?.type !== loginComponentManager.TextType.RICH_TEXT) {
              local_1_0.ifElseBranchUpdateFunction(2, function () {});
            } else if (local_2_0?.text) {
              local_1_0.ifElseBranchUpdateFunction(1, function () {
                local_1_0.observeComponentCreation2(function (p0, p1) {
                  Span.create(local_2_0?.text);
                  Span.fontSize({
                    "id": 125829684,
                    "type": 10002,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Span.fontColor("#CE0E2D");
                  Span.fontFamily({
                    "id": 125829695,
                    "type": 10003,
                    "params": [],
                    "bundleName": "com.example.ldpflyefb",
                    "moduleName": "entry"
                  });
                  Span.fontWeight(FontWeight.Medium);
                  Span.onClick(function () {
                    hilog.info(local_1_0.domainId, local_1_0.logTag, "click privacy text tag: " + local_2_0.tag + "");
                    if (local_2_0.tag) {
                      local_1_0.clickHyperlinkText(local_2_0.tag);
                    }
                  });
                }, Span);
              });
            } else {
              local_1_0.ifElseBranchUpdateFunction(2, function () {});
            }
          } else if (local_2_0?.text) {
            local_1_0.ifElseBranchUpdateFunction(0, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Span.create(local_2_0?.text);
                Span.fontSize({
                  "id": 125829684,
                  "type": 10002,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontColor({
                  "id": 125829210,
                  "type": 10001,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontFamily({
                  "id": 125829694,
                  "type": 10003,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontWeight(FontWeight.Regular);
              }, Span);
            });
          } else if (local_2_0?.type !== loginComponentManager.TextType.RICH_TEXT) {
            local_1_0.ifElseBranchUpdateFunction(2, function () {});
          } else if (local_2_0?.text) {
            local_1_0.ifElseBranchUpdateFunction(1, function () {
              local_1_0.observeComponentCreation2(function (p0, p1) {
                Span.create(local_2_0?.text);
                Span.fontSize({
                  "id": 125829684,
                  "type": 10002,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontColor("#CE0E2D");
                Span.fontFamily({
                  "id": 125829695,
                  "type": 10003,
                  "params": [],
                  "bundleName": "com.example.ldpflyefb",
                  "moduleName": "entry"
                });
                Span.fontWeight(FontWeight.Medium);
                Span.onClick(function () {
                  hilog.info(local_1_0.domainId, local_1_0.logTag, "click privacy text tag: " + local_2_0.tag + "");
                  if (local_2_0.tag) {
                    local_1_0.clickHyperlinkText(local_2_0.tag);
                  }
                });
              }, Span);
            });
          } else {
            local_1_0.ifElseBranchUpdateFunction(2, function () {});
          }
        }, If);
        If.pop();
      }, function (p0) {
        return p0.text.toString();
      }, false, false);
    }, ForEach);
    ForEach.pop();
    Text.pop();
    Row.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Flex.create({
        "direction": FlexDirection.Row
      });
      Flex.margin({
        "top": 8,
        "left": {
          "id": 125829747,
          "type": 10002,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "right": {
          "id": 125829747,
          "type": 10002,
          "params": [],
          "bundleName": "com.example.ldpflyefb",
          "moduleName": "entry"
        },
        "bottom": 16
      });
    }, Flex);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("取消", {
        "type": ButtonType.Capsule,
        "stateEffect": true
      });
      Button.id("huawei_loginPanel_agreement_cancel_btn");
      Button.fontColor({
        "id": 125829210,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontSize({
        "id": 125829681,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontFamily({
        "id": 125829695,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.backgroundColor(Color.Transparent);
      Button.fontWeight(FontWeight.Medium);
      Button.focusable(true);
      Button.focusOnTouch(true);
      Button.constraintSize({
        "minHeight": 40,
        "maxWidth": 400
      });
      Button.width("50%");
      Button.onClick(function () {
        hilog.info(local_1_0.domainId, local_1_0.logTag, "HuaweiAgreementDialog cancel.");
        local_1_0.cancel();
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("同意并登录", {
        "type": ButtonType.Capsule,
        "stateEffect": true
      });
      Button.id("huawei_loginPanel_agreement_dialog_login_btn");
      Button.fontColor(Color.White);
      Button.backgroundColor("#CE0E2D");
      Button.fontSize({
        "id": 125829681,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontFamily({
        "id": 125829695,
        "type": 10003,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Button.fontWeight(FontWeight.Medium);
      Button.focusable(true);
      Button.focusOnTouch(true);
      Button.constraintSize({
        "minHeight": 40,
        "maxWidth": 400
      });
      Button.width("50%");
      Button.onClick(function () {
        hilog.info(local_1_0.domainId, local_1_0.logTag, "HuaweiAgreementDialog confirm.");
        local_1_0.confirm();
      });
    }, Button);
    Button.pop();
    Flex.pop();
    Column.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
}
ErrorCode = {
  ERROR_CODE_LOGIN_OUT: 1001502001,
  1001502001: "ERROR_CODE_LOGIN_OUT",
  ERROR_CODE_NOT_SUPPORTED: 1001500003,
  1001500003: "ERROR_CODE_NOT_SUPPORTED",
  ERROR_CODE_NETWORK_ERROR: 1001502005,
  1001502005: "ERROR_CODE_NETWORK_ERROR",
  ERROR_CODE_INTERNAL_ERROR: 1001502009,
  1001502009: "ERROR_CODE_INTERNAL_ERROR",
  ERROR_CODE_USER_CANCEL: 1001502012,
  1001502012: "ERROR_CODE_USER_CANCEL",
  ERROR_CODE_SYSTEM_SERVICE: 12300001,
  12300001: "ERROR_CODE_SYSTEM_SERVICE",
  ERROR_CODE_AGREEMENT_STATUS_NOT_ACCEPTED: 1005300001,
  1005300001: "ERROR_CODE_AGREEMENT_STATUS_NOT_ACCEPTED",
  ERROR_CODE_PARAMETER_ERROR: 401,
  401: "ERROR_CODE_PARAMETER_ERROR",
  ERROR_CODE_REQUEST_REFUSE: 1001500002,
  1001500002: "ERROR_CODE_REQUEST_REFUSE"
};
registerNamedRoute(function () {
  return new QuickLoginComponent(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/AccountPage",
  "pageFullPath": "entry/src/main/ets/pages/AccountPage",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
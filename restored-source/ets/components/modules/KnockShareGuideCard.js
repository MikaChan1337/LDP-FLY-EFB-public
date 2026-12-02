/*
* class name:L&entry/src/main/ets/components/modules/KnockShareGuideCard&;
* Source code created from a .abc file.
*/
import { LengthMetrics } from "@ohos:arkui.node";
import Logger from "@normalized:N&&&entry/src/main/ets/utils/logger&";
import image from "@ohos:multimedia.image";
let local_0_0, local_0_1, local_0_2, local_0_3;
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
local_0_3 = 90;
local_0_2 = 80;
local_0_0 = "resources/rawfile/";
local_0_1 = Logger.getLogger("[KnockShareGuideCard]");
export class KnockShareSingleGuideCard extends ViewPU {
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
    v0.__running = new SynchedPropertySimpleOneWayPU(p1.running, v0, "running");
    v0.res = undefined;
    v0.minHeight = undefined;
    v0.hasIndicator = undefined;
    v0.__animReady = new ObservedPropertySimplePU(false, v0, "animReady");
    v0.animFrames = [];
    v0.staticFrame = [];
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.running === undefined) {
      this.__running.set(false);
    }
    if (p0.res !== undefined) {
      this.res = p0.res;
    }
    if (p0.minHeight !== undefined) {
      this.minHeight = p0.minHeight;
    }
    if (p0.hasIndicator !== undefined) {
      this.hasIndicator = p0.hasIndicator;
    }
    if (p0.animReady !== undefined) {
      this.animReady = p0.animReady;
    }
    if (p0.animFrames !== undefined) {
      this.animFrames = p0.animFrames;
    }
    if (p0.staticFrame !== undefined) {
      this.staticFrame = p0.staticFrame;
    }
  }
  updateStateVars(p0) {
    this.__running.reset(p0.running);
  }
  purgeVariableDependenciesOnElmtId(p0) {
    this.__running.purgeDependencyOnElmtId(p0);
    this.__animReady.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__running.aboutToBeDeleted();
    this.__animReady.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  updateRecycleElmtId(p0, p1) {
    this.__running.updateElmtId(p0, p1);
    this.__animReady.updateElmtId(p0, p1);
  }
  get running() {
    return this.__running.get();
  }
  set running(p0) {
    this.__running.set(p0);
  }
  get animReady() {
    return this.__animReady.get();
  }
  set animReady(p0) {
    this.__animReady.set(p0);
  }
  aboutToAppear() {
    let local_1_0 = this;
    local_1_0.staticFrame.push({
      "src": local_0_0 + local_1_0.getPath(1)
    });
    local_1_0.loadPixels().then(function () {
      local_1_0.animReady = true;
    });
  }
  tipTextsBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create({
        "space": 2
      });
      Column.padding({
        "start": LengthMetrics.vp(16),
        "top": LengthMetrics.vp(12),
        "bottom": LengthMetrics.vp(local_1_0.hasIndicator ? 24 : 12)
      });
      Column.margin({
        "end": LengthMetrics.vp(local_1_0.minHeight * 1.5)
      });
      if (p1) {
        Column.alignItems(HorizontalAlign.Start);
        Column.id("tips_container");
        Column.alignRules({
          "left": {
            "anchor": "__container__",
            "align": HorizontalAlign.Start
          },
          "right": {
            "anchor": "__container__",
            "align": HorizontalAlign.End
          }
        });
        Column.constraintSize({
          "minHeight": local_1_0.minHeight
        });
        Column.zIndex(1);
      }
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("可碰一碰分享");
      Text.fontColor({
        "id": 125830982,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      Text.fontSize({
        "id": 125830971,
        "type": 10002,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      if (p1) {
        Text.fontFamily("HarmonyHeiTi");
        Text.textAlign(TextAlign.Start);
        Text.fontWeight(FontWeight.Medium);
        Text.lineHeight(19);
        Text.maxFontScale(1);
      }
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create();
      if (p1) {
        Text.fontSize(12);
        Text.minFontSize(10);
        Text.maxFontSize(12);
        Text.lineHeight(16);
        Text.maxLines(3);
        Text.maxFontScale(1);
        Text.fontFamily("HarmonyHeiTi");
        Text.wordBreak(WordBreak.BREAK_WORD);
        Text.textAlign(TextAlign.Start);
        Text.width("100%");
      }
    }, Text);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Span.create(local_1_0.res.text);
      Span.fontColor({
        "id": 125829216,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      });
      if (p1) {
        Span.fontWeight(FontWeight.Regular);
      }
    }, Span);
    Text.pop();
    Column.pop();
  }
  animSurfaceBuilder(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ImageAnimator.create();
      ImageAnimator.images(local_1_0.animReady ? local_1_0.animFrames : local_1_0.staticFrame);
      ImageAnimator.iterations(-1);
      ImageAnimator.state(local_1_0.animReady && local_1_0.running ? AnimationStatus.Running : AnimationStatus.Paused);
      if (p1) {
        ImageAnimator.aspectRatio(1.5);
        ImageAnimator.state(AnimationStatus.Running);
        ImageAnimator.id("knock_share_guide_anim");
        ImageAnimator.alignRules({
          "center": {
            "anchor": "tips_container",
            "align": VerticalAlign.Center
          },
          "right": {
            "anchor": "__container__",
            "align": HorizontalAlign.End
          }
        });
        ImageAnimator.margin(0);
        ImageAnimator.height(local_1_0.minHeight);
        ImageAnimator.accessibilityLevel("no");
      }
    }, ImageAnimator);
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      RelativeContainer.create();
      RelativeContainer.backgroundColor(local_1_0.getColor({
        "id": 125830991,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      }, 0.02));
      RelativeContainer.borderColor(local_1_0.getColor({
        "id": 125830991,
        "type": 10001,
        "params": [],
        "bundleName": "com.example.ldpflyefb",
        "moduleName": "entry"
      }, 0.05));
      if (p1) {
        RelativeContainer.borderRadius(8);
        RelativeContainer.borderWidth(1);
        RelativeContainer.clip(true);
        RelativeContainer.height("auto");
        RelativeContainer.margin({
          "left": 16,
          "right": 16
        });
      }
    }, RelativeContainer);
    local_1_0.tipTextsBuilder.bind(local_1_0)();
    local_1_0.animSurfaceBuilder.bind(local_1_0)();
    RelativeContainer.pop();
  }
  getColor(p0, p1) {
    let v0 /*logger*/, v3;
    if (!p1) {
      return p0;
    }
    v0 = this.getUIContext().getHostContext();
    try {
      v0 = v0.resourceManager.getColorSync(p0.id);
      if (p1 !== undefined && p1 >= 0 && p1 <= 1) {
        v0 = Math.floor((255 & (v0 & 4278190080) >> 24) * p1) << 24 | v0 & 16777215;
      }
      return v0;
    } catch (catchAcc) {
      v3 = "getColorSync error. Code: " + catchAcc?.code + ", message: ";
      local_0_1.error(v3 + catchAcc?.message + "");
      return p0;
    }
  }
  async loadPixels() {
    let v4;
    let v3 = [];
    for (v4 = 1; v4 <= this.res.framesCount; v4 += 1) {
      v3.push(this.loadByRawfile(v4));
    }
    this.animFrames = await Promise.all(v3);
    return undefined;
  }
  async loadByRawfile(p0) {
    let v3, v11;
    let v4 /*logger*/ = this.getPath(p0);
    let v5 /*RAWFILE_SRC_PREFIX*/ = local_0_0 + v4;
    let v6 /*logger*/ = undefined;
    let v7 = this.getUIContext().getHostContext();
    let v8 = undefined;
    try {
      v6 = image.createImageSource(await v7.resourceManager.getRawFd(v4));
      v11 = v6;
      v5 = await v6.createPixelMapUsingAllocator({}, image.AllocatorType.DMA);
    } catch (catchAcc) {
      local_0_1.error("Failed to load by rawfile: " + catchAcc?.code + ", " + catchAcc?.message + "");
      v6 = v11;
    } finally {
      try {
        v7.resourceManager.closeRawFd(v4);
        if (v6 != null) {
          v6.release();
        }
      } catch (catchAcc) {
        v8 = "closeRawFd error. Code: " + catchAcc?.code + ", message: ";
        local_0_1.error(v8 + catchAcc?.message + "");
      }
    }
    v4 = 30;
    v6 = {
      "src": v5,
      "duration": null
    };
    if (this.res.fps !== null && this.res.fps !== undefined) {
      v4 = this.res.fps;
    }
    v8 = 0;
    v4 = Math.floor(1000 / v4);
    if (p0 !== 1) {
      if (p0 === this.res.framesCount && (v3 = this.res.stopDelay, this.res.stopDelay !== null) && this.res.stopDelay !== undefined) {
        v8 = v3;
      }
    } else if (this.res.startDelay !== null && this.res.startDelay !== undefined) {
      v8 = this.res.startDelay;
    }
    v6.duration = v4 + v8;
    return v6;
  }
  getPath(p0) {
    return "" + this.res.rawfilePrefix + "" + p0.toString().padStart(2, "0") + ".webp";
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
export default class KnockShareGuideCard extends ViewPU {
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
    v0.cardSwiperResources = undefined;
    v0.__swiperIndex = new ObservedPropertySimplePU(0, v0, "swiperIndex");
    v0.addProvidedVar("swiperIndex", v0.__swiperIndex, false);
    v0.indicatorController = new IndicatorComponentController();
    v0.setInitiallyProvidedValue(p1);
    v0.finalizeConstruction();
    return v0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.cardSwiperResources !== undefined) {
      this.cardSwiperResources = p0.cardSwiperResources;
    }
    if (p0.swiperIndex !== undefined) {
      this.swiperIndex = p0.swiperIndex;
    }
    if (p0.indicatorController !== undefined) {
      this.indicatorController = p0.indicatorController;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__swiperIndex.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__swiperIndex.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get swiperIndex() {
    return this.__swiperIndex.get();
  }
  set swiperIndex(p0) {
    this.__swiperIndex.set(p0);
  }
  indicatorBuilder(p0) {
    this.observeComponentCreation2(function (p0, p1) {
      IndicatorComponent.create();
    }, IndicatorComponent);
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.cardSwiperResources.length === 1) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            __Common__.create();
            __Common__.width("100%");
          }, __Common__);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            __Recycle__.create();
          }, __Recycle__);
          Reusable(KnockShareSingleGuideCard);
          local_1_0.observeRecycleComponentCreation("KnockShareSingleGuideCard", function (p0, p1, p2, p3) {
            let v0 /*KnockShareSingleGuideCard*/;
            let local_2_0 = p2;
            if (local_2_0 === undefined) {
              local_2_0 = null;
            }
            if (p3 === undefined) {
              p3 = false;
            }
            ViewStackProcessor.StartGetAccessRecordingFor(p0);
            if (p1) {
              v0 = local_2_0 || new KnockShareSingleGuideCard(local_1_0, {
                "running": true,
                "res": local_1_0.cardSwiperResources[0],
                "minHeight": local_0_2,
                "hasIndicator": false
              }, undefined, p0, function () {}, {
                "page": "entry/src/main/ets/components/modules/KnockShareGuideCard.ets",
                "line": 203,
                "col": 7
              });
              v0.paramsGenerator_ = function () {
                return {
                  "running": true,
                  "res": local_1_0.cardSwiperResources[0],
                  "minHeight": local_0_2,
                  "hasIndicator": false
                };
              };
              ViewPU.createRecycle(v0, p3 ? local_2_0 == null : local_2_0 !== null, "KnockShareSingleGuideCard", function () {
                let v2;
                if (local_1_0.__pushRecycleElmtIdToRenderStack__Internal && typeof local_1_0.__pushRecycleElmtIdToRenderStack__Internal === "function") {
                  v2 = local_2_0 == null ? undefined : local_2_0.id__();
                  local_1_0.__pushRecycleElmtIdToRenderStack__Internal(v2);
                }
                if (local_2_0 && typeof local_2_0.aboutToReuseInternal === "function") {
                  local_2_0.aboutToReuseInternal();
                } else {
                  if (local_2_0.aboutToReuse && typeof local_2_0.aboutToReuse === "function") {
                    local_2_0.aboutToReuse({
                      "running": true,
                      "res": local_1_0.cardSwiperResources[0],
                      "minHeight": local_0_2,
                      "hasIndicator": false
                    });
                  }
                  local_2_0.rerender();
                }
                if (local_1_0.__popRecycleElmtIdFromRenderStack__Internal && typeof local_1_0.__popRecycleElmtIdFromRenderStack__Internal === "function") {
                  local_1_0.__popRecycleElmtIdFromRenderStack__Internal();
                }
              });
            } else {
              local_1_0.updateStateVarsOfChildByElmtId(p0, {
                "running": true
              });
            }
            ViewStackProcessor.StopGetAccessRecording();
          }, KnockShareSingleGuideCard);
          __Common__.pop();
          __Recycle__.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Stack.create({
              "alignContent": Alignment.Bottom
            });
          }, Stack);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Swiper.create();
            Swiper.constraintSize({
              "minHeight": local_0_3
            });
            Swiper.width("100%");
            Swiper.zIndex(2);
            Swiper.onChange(function (p0) {
              local_1_0.swiperIndex = p0;
            });
            Swiper.autoPlay(false);
            Swiper.loop(true);
            Swiper.indicator(true);
            Swiper.itemSpace(12);
            Swiper.indicator(local_1_0.indicatorController);
          }, Swiper);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            ForEach.create();
            local_1_0.forEachUpdateFunction(p0, local_1_0.cardSwiperResources, function (p0, p1) {
              let local_2_0 = p1;
              let local_2_1 = p0;
              local_1_0.observeComponentCreation2(function (p0, p1) {
                __Recycle__.create();
              }, __Recycle__);
              Reusable(KnockShareSingleGuideCard);
              local_1_0.observeRecycleComponentCreation("KnockShareSingleGuideCard", function (p0, p1, p2, p3) {
                let v0 /*KnockShareSingleGuideCard*/;
                let local_3_0 = p2;
                if (local_3_0 === undefined) {
                  local_3_0 = null;
                }
                if (p3 === undefined) {
                  p3 = false;
                }
                ViewStackProcessor.StartGetAccessRecordingFor(p0);
                if (p1) {
                  v0 = local_3_0 || new KnockShareSingleGuideCard(local_1_0, {
                    "running": local_1_0.swiperIndex === local_2_0,
                    "res": local_2_1,
                    "minHeight": local_0_3,
                    "hasIndicator": true
                  }, undefined, p0, function () {}, {
                    "page": "entry/src/main/ets/components/modules/KnockShareGuideCard.ets",
                    "line": 214,
                    "col": 13
                  });
                  v0.paramsGenerator_ = function () {
                    return {
                      "running": local_1_0.swiperIndex === local_2_0,
                      "res": local_2_1,
                      "minHeight": local_0_3,
                      "hasIndicator": true
                    };
                  };
                  ViewPU.createRecycle(v0, p3 ? local_3_0 == null : local_3_0 !== null, "KnockShareSingleGuideCard", function () {
                    let v2;
                    if (local_1_0.__pushRecycleElmtIdToRenderStack__Internal && typeof local_1_0.__pushRecycleElmtIdToRenderStack__Internal === "function") {
                      v2 = local_3_0 == null ? undefined : local_3_0.id__();
                      local_1_0.__pushRecycleElmtIdToRenderStack__Internal(v2);
                    }
                    if (local_3_0 && typeof local_3_0.aboutToReuseInternal === "function") {
                      local_3_0.aboutToReuseInternal();
                    } else {
                      if (local_3_0.aboutToReuse && typeof local_3_0.aboutToReuse === "function") {
                        local_3_0.aboutToReuse({
                          "running": local_1_0.swiperIndex === local_2_0,
                          "res": local_2_1,
                          "minHeight": local_0_3,
                          "hasIndicator": true
                        });
                      }
                      local_3_0.rerender();
                    }
                    if (local_1_0.__popRecycleElmtIdFromRenderStack__Internal && typeof local_1_0.__popRecycleElmtIdFromRenderStack__Internal === "function") {
                      local_1_0.__popRecycleElmtIdFromRenderStack__Internal();
                    }
                  });
                } else {
                  local_1_0.updateStateVarsOfChildByElmtId(p0, {
                    "running": local_1_0.swiperIndex === local_2_0
                  });
                }
                ViewStackProcessor.StopGetAccessRecording();
              }, KnockShareSingleGuideCard);
              __Recycle__.pop();
            }, undefined, true, false);
          }, ForEach);
          ForEach.pop();
          Swiper.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.height(24);
            Row.width("100%");
            Row.zIndex(3);
            Row.padding(0);
            Row.justifyContent(FlexAlign.Center);
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            IndicatorComponent.create(local_1_0.indicatorController);
            IndicatorComponent.style(new DotIndicator());
            IndicatorComponent.responseRegion({
              "y": 4,
              "height": 24
            });
          }, IndicatorComponent);
          Row.pop();
          Stack.pop();
        });
      }
    }, If);
    If.pop();
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
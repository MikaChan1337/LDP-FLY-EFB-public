/*
* class name:L&entry/src/main/ets/utils/BreakpointSystem&;
* Source code created from a .abc file.
*/
export const BreakpointTypeEnum = {
  XS: "xs",
  SM: "sm",
  MD: "md",
  LG: "lg",
  XL: "xl"
};
export class BreakpointSystem {
  constructor() {
    this.windowClass = null;
    this.currentBreakpoint = BreakpointTypeEnum.SM;
  }
  getBreakpointType(p0) {
    if (p0 >= 1440) {
      return BreakpointTypeEnum.XL;
    }
    if (p0 >= 840) {
      return BreakpointTypeEnum.LG;
    }
    if (p0 >= 600) {
      return BreakpointTypeEnum.MD;
    }
    if (p0 >= 320) {
      return BreakpointTypeEnum.SM;
    }
    return BreakpointTypeEnum.XS;
  }
  async register() {
    let local_0_0 = this;
    try {
      local_0_0.windowClass = getContext(local_0_0).windowStage.getMainWindowSync();
      if (local_0_0.windowClass) {
        local_0_0.currentBreakpoint = local_0_0.getBreakpointType(local_0_0.windowClass.getWindowProperties().windowRect.width);
        AppStorage.setOrCreate("currentBreakpoint", local_0_0.currentBreakpoint);
        local_0_0.windowClass.on("windowSizeChange", function (p0) {
          let v0 = local_0_0.getBreakpointType(p0.width);
          if (v0 !== local_0_0.currentBreakpoint) {
            local_0_0.currentBreakpoint = v0;
            AppStorage.setOrCreate("currentBreakpoint", local_0_0.currentBreakpoint);
            console.info("BreakpointSystem", "Breakpoint changed to: " + local_0_0.currentBreakpoint + "");
          }
        });
      }
    } catch (catchAcc) {
      console.error("BreakpointSystem", "Failed to register breakpoint listener: " + JSON.stringify(catchAcc) + "");
    }
    return undefined;
  }
  unregister() {
    if (this.windowClass) {
      this.windowClass.off("windowSizeChange");
      this.windowClass = null;
    }
  }
  getCurrentBreakpoint() {
    return this.currentBreakpoint;
  }
}
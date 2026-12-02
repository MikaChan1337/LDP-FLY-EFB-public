/*
* class name:L&entry/src/main/ets/utils/logger&;
* Source code created from a .abc file.
*/
let acc;
let local_0_1 = "HuaweiShare";
let local_0_0 = new Map();
{
  let local_1_0;
  acc = class Logger {
    static singleton = new local_1_0();
    constructor(p0) {
      this._tag = undefined;
      this._tag = p0;
    }
    get tag() {
      return this._tag || "";
    }
    static getOrCreate(p0) {
      let v0 /*Logger*/ = local_0_0.get(p0);
      if (!v0) {
        v0 = new local_1_0(p0);
        local_0_0.set(p0, v0);
      }
      return v0;
    }
    static getLogger(p0) {
      return p0 ? local_1_0.getOrCreate(p0) : local_1_0.singleton;
    }
    info(p0) {
      console.info("" + local_0_1 + "-" + this.tag + ": " + [...p0].join(" ") + "");
    }
    debug(p0) {
      console.debug("" + local_0_1 + "-" + this.tag + ": " + [...p0].join(" ") + "");
    }
    warn(p0) {
      console.warn("" + local_0_1 + "-" + this.tag + ": " + [...p0].join(" ") + "");
    }
    error(p0) {
      console.error("" + local_0_1 + "-" + this.tag + ": " + [...p0].join(" ") + "");
    }
  };
  local_1_0 = acc;
}
export default acc;
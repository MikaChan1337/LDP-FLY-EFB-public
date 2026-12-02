/*
* class name:L&entry/src/main/ets/common/GlobalContext&;
* Source code created from a .abc file.
*/
export class GlobalContext {
  static context = undefined;
  constructor() {}
  static initContext(p0) {
    GlobalContext.context = p0;
  }
  static getContext() {
    return GlobalContext.context;
  }
}
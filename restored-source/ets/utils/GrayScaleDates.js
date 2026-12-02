/*
* class name:L&entry/src/main/ets/utils/GrayScaleDates&;
* Source code created from a .abc file.
*/
import http from "@ohos:net.http";
import preferences from "@ohos:data.preferences";
export default class GrayScaleDates {
  static dates = ["05-12", "07-07", "09-18", "09-30", "12-13"];
  static remoteDates = [];
  static REMOTE_URL = "https://captain1275.github.io/grayscale-dates.json";
  static PREFS_NAME = "GrayScalePrefs";
  static REMOTE_DATES_KEY = "remoteDates";
  static initialized = false;
  constructor() {}
  static async initRemoteData(p0) {
    let v0, acc;
    try {
      console.log("[GrayScaleDates] === 开始初始化灰度日期配置 ===");
      v0 = await (await preferences.getPreferences(p0, GrayScaleDates.PREFS_NAME)).get(GrayScaleDates.REMOTE_DATES_KEY, []);
      if (v0 && v0.length > 0) {
        GrayScaleDates.remoteDates = v0;
        console.log("[GrayScaleDates] ✓ 本地缓存读取成功: " + GrayScaleDates.remoteDates.length + " 个日期");
      } else {
        console.log("[GrayScaleDates] ○ 无本地缓存数据");
      }
      GrayScaleDates.initialized = true;
      console.log("[GrayScaleDates] → 后台异步获取最新配置");
      acc = GrayScaleDates.fetchAndCacheRemoteDates(p0).then(function (p0) {
        console.log("[GrayScaleDates] 后台网络更新结果: " + (p0 ? "✓ 成功" : "✗ 失败") + "");
      });
      acc.catch(function (p0) {
        console.log("[GrayScaleDates] 后台网络更新异常:", p0);
      });
      console.log("[GrayScaleDates] === 初始化完成（本地数据已就绪）===");
    } catch (catchAcc) {
      console.log("[GrayScaleDates] ✗ 初始化远程灰度数据失败:", catchAcc);
      GrayScaleDates.initialized = true;
    }
    return undefined;
  }
  static async fetchAndCacheRemoteDates(p0) {
    let v0, v4 /*preferences*/, v5 /*GrayScaleDates*/;
    try {
      console.log("[GrayScaleDates] → 发送网络请求到: " + GrayScaleDates.REMOTE_URL + "");
      v0 = await http.createHttp().request(GrayScaleDates.REMOTE_URL, {
        "method": http.RequestMethod.GET,
        "header": {
          "Content-Type": "application/json"
        }
      });
      console.log("[GrayScaleDates] ← 网络响应状态码: " + v0.responseCode + "");
      console.log("[GrayScaleDates] ← 响应内容类型: " + typeof v0.result + "");
      console.log("[GrayScaleDates] ← 响应内容预览: " + String(v0.result).substring(0, 100) + "...");
      if (v0.responseCode !== 200) {
        console.log("[GrayScaleDates] ✗ 网络请求失败，状态码: " + v0.responseCode + "");
        return false;
      }
      if (typeof v0.result === "string") {
        v4 = JSON.parse(v0.result);
        console.log("[GrayScaleDates] ✓ 解析远程数据成功");
        if (Array.isArray(v4.dates)) {
          v5 = GrayScaleDates.remoteDates.length;
          GrayScaleDates.remoteDates = v4.dates;
          v5 = "[GrayScaleDates] ✓ 远程数据更新: " + v5 + " → ";
          console.log(v5 + GrayScaleDates.remoteDates.length + " 个日期");
          console.log("[GrayScaleDates] 当前远程日期列表: " + GrayScaleDates.remoteDates.join(", ") + "");
          v0 = await preferences.getPreferences(p0, GrayScaleDates.PREFS_NAME);
          await v0.put(GrayScaleDates.REMOTE_DATES_KEY, GrayScaleDates.remoteDates);
          await v0.flush();
          console.log("[GrayScaleDates] ✓ 远程数据已缓存到本地存储");
          return true;
        }
        console.log("[GrayScaleDates] ✗ 远程数据格式不正确，dates不是数组");
        return false;
      }
      console.log("[GrayScaleDates] ✗ 响应内容不是字符串格式");
      return false;
    } catch (catchAcc) {
      console.log("[GrayScaleDates] ✗ 获取远程灰度数据失败:", catchAcc);
      return false;
    }
  }
  static addDate(p0) {
    console.log("[GrayScaleDates] + 添加本地日期: " + p0 + "");
    if (!GrayScaleDates.dates.includes(p0)) {
      GrayScaleDates.dates.push(p0);
      console.log("[GrayScaleDates] ✓ 本地日期添加成功，当前共 " + GrayScaleDates.dates.length + " 个日期");
    } else {
      console.log("[GrayScaleDates] ○ 日期已存在: " + p0 + "");
    }
  }
  static removeDate(p0) {
    let v1 /*GrayScaleDates*/;
    console.log("[GrayScaleDates] - 移除本地日期: " + p0 + "");
    v1 = GrayScaleDates.dates.indexOf(p0);
    if (v1 > -1) {
      GrayScaleDates.dates.splice(v1, 1);
      console.log("[GrayScaleDates] ✓ 本地日期移除成功，剩余 " + GrayScaleDates.dates.length + " 个日期");
    } else {
      console.log("[GrayScaleDates] ○ 日期不存在: " + p0 + "");
    }
  }
  static isGrayScaleDate(p0) {
    let v0 /*GrayScaleDates*/ = p0.substring(5);
    console.log("[GrayScaleDates] ? 检查日期是否需要置灰: " + p0 + " (MM-DD: " + v0 + ")");
    console.log("[GrayScaleDates] → 检查本地数据 (" + GrayScaleDates.dates.length + " 个日期)");
    if (GrayScaleDates.dates.includes(v0)) {
      v0 = "[GrayScaleDates] ✓ 在本地数据中找到匹配项: " + v0 + "";
      console.log(v0);
      console.log("[GrayScaleDates] = 最终结果: 需要置灰（基于本地数据）");
      return true;
    }
    console.log("[GrayScaleDates] ✗ 本地数据中未找到匹配项: " + v0 + "");
    if (GrayScaleDates.initialized && GrayScaleDates.remoteDates.length > 0) {
      console.log("[GrayScaleDates] → 检查远程数据 (" + GrayScaleDates.remoteDates.length + " 个日期)");
      if (GrayScaleDates.remoteDates.includes(v0)) {
        v0 = "[GrayScaleDates] ✓ 在远程数据中找到匹配项: " + v0 + "";
        console.log(v0);
        console.log("[GrayScaleDates] = 最终结果: 需要置灰（基于远程数据）");
        return true;
      }
      v0 = "[GrayScaleDates] ✗ 远程数据中未找到匹配项: " + v0 + "";
      console.log(v0);
    } else if (!GrayScaleDates.initialized) {
      console.log("[GrayScaleDates] ○ 远程数据尚未初始化");
    } else {
      console.log("[GrayScaleDates] ○ 无远程数据");
    }
    console.log("[GrayScaleDates] = 最终结果: 无需置灰");
    return false;
  }
}
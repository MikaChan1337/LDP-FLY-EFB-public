/*
* class name:L&entry/src/main/ets/utils/MembershipUtil&;
* Source code created from a .abc file.
*/
import http from "@ohos:net.http";
import preferences from "@ohos:data.preferences";
let local_0_0 = "AppPreferences";
let local_0_1 = "userNickname";
let local_0_2 = "vipCacheFlag";
let local_0_3 = "vipCacheExpire";
let local_0_4 = "vipCacheCheckedAt";
let local_0_5 = "vipCacheCallsign";
let local_0_6 = 12 * 60 * 60 * 1000;
let local_0_7 = 7 * 24 * 60 * 60 * 1000;
let local_0_8 = "https://system.ldpfly.cn/hmos/iap";
export class MembershipUtil {
  constructor() {}
  static async getCallsign(p0) {
    try {
      return await (await preferences.getPreferences(p0, local_0_0)).get(local_0_1, "");
    } catch (catchAcc) {
      return "";
    }
  }
  static async isVip(p0, p1) {
    let v0, v4 /*GRACE_MS*/, v6 /*preferences*/, v7 /*MembershipUtil*/, v8 /*CACHE_FRESH_MS*/, v9 /*MembershipUtil*/, v10, v11, v12, v14 /*KEY_EXPIRE*/;
    if (p1 === undefined) {
      p1 = false;
    }
    v0 = await MembershipUtil.getCallsign(p0);
    v4 = v0;
    if (v0 === "") {
      return false;
    }
    v6 = await preferences.getPreferences(p0, local_0_0);
    v7 = await v6.get(local_0_2, false);
    v8 = await v6.get(local_0_3, "");
    v14 = await v6.get(local_0_4, 0);
    v9 = await v6.get(local_0_5, "");
    v10 = v6;
    v6 = v14;
    v11 = v7;
    v12 = v8;
    if (v9 !== v0) {
      v11 = false;
      v12 = "";
      v6 = 0;
    }
    if (v11 && v12 !== "" && MembershipUtil.isExpired(v12)) {
      return false;
    }
    v7 = !p1 && v6 > 0;
    if (v7) {
      if (Date.now() - v6 < local_0_6) {
        return v11;
      }
    }
    try {
      v0 = await MembershipUtil.queryServer(p0, JSON.stringify({
        "callsign": v4
      }));
      if (v10 !== null) {
        await MembershipUtil.saveCache(v10, v0, v4);
      }
      return v0;
    } catch (catchAcc) {
      console.error("MembershipUtil query failed: " + catchAcc.message);
      return v6 > 0 && Date.now() - v6 < local_0_7 && v11;
    }
  }
  static async invalidate(p0) {
    let v0;
    try {
      v0 = await preferences.getPreferences(p0, local_0_0);
      await v0.put(local_0_4, 0);
      await v0.flush();
    } catch (catchAcc) {}
    return undefined;
  }
  static isExpired(p0) {
    let v0;
    try {
      v0 = new Date(p0.replace(" ", "T")).getTime();
      return !isNaN(v0) && v0 <= Date.now() + 60 * 1000;
    } catch (catchAcc) {
      return false;
    }
  }
  static async saveCache(p0, p1, p2) {
    await p0.put(local_0_2, p1);
    await p0.put(local_0_5, p2);
    await p0.put(local_0_4, Date.now());
    await p0.flush();
    return undefined;
  }
  static async queryServer(p0, p1) {
    let v0, v5, v7, v14, v15 /*SERVER_BASE*/;
    let v3 /*http*/ = http.createHttp();
    try {
      v0 = await v3.request(local_0_8 + "/status.php", {
        "method": http.RequestMethod.POST,
        "header": {
          "Content-Type": "application/json"
        },
        "extraData": p1,
        "connectTimeout": 8000,
        "readTimeout": 8000
      });
      if (v0.responseCode === 200) {
        v14 = JSON.parse(v0.result);
        v15 = v14.vip === true;
        v14 = v14.expire ?? "";
        try {
          v0 = await preferences.getPreferences(p0, local_0_0);
          if (v14 === "") {
            v14 = "";
          }
          await v0.put(local_0_3, v14);
          await v0.flush();
        } catch (catchAcc) {}
        v3.destroy();
        return v15;
      }
      throw new Error("http " + v0.responseCode);
    } catch (catchAcc) {
      if (v5 == undefined) {
        v7.destroy();
      }
      throw catchAcc;
    }
  }
}
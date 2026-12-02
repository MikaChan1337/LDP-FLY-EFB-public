/*
* class name:L&entry/src/main/ets/utils/NTPClient&;
* Source code created from a .abc file.
*/
import socket from "@ohos:net.socket";
export class NTPClient {
  constructor(p0, p1) {
    this.port = 123;
    this.timeout = 5000;
    this.server = p0;
    if (p1) {
      this.port = p1;
    }
  }
  async getTimeOffset() {
    let acc;
    let local_0_0 = this;
    acc = new Promise(function (p0, p1) {
      let v2 /*socket*/, v3 /*ntpData*/;
      let local_1_3, local_1_4;
      let local_1_5 = p0;
      let local_1_1 = p1;
      let local_1_0 = socket.constructUDPSocketInstance();
      let local_1_2 = null;
      local_1_2 = setTimeout(function () {
        if (local_1_0) {
          local_1_0.close();
        }
        local_1_1(new Error("NTP请求超时"));
      }, local_0_0.timeout);
      local_1_3 = new ArrayBuffer(48);
      v2 = new Uint8Array(local_1_3);
      for (v3 = 0; v3 < 48; v3 += 1) {
        v2[v3] = 0;
      }
      v2[0] = 27;
      local_1_4 = Date.now();
      local_1_0.bind({
        "address": "0.0.0.0",
        "port": 0
      }, function (p0) {
        let acc;
        if (p0) {
          if (local_1_2) {
            clearTimeout(local_1_2);
          }
          local_1_1(new Error("UDP绑定失败: " + p0.message + ""));
          return;
        }
        acc = local_1_0.send({
          "data": local_1_3,
          "address": {
            "address": local_0_0.server,
            "port": local_0_0.port
          }
        }).then(function () {
          local_1_0.on("message", function (p0) {
            let v1 /*client*/;
            if (local_1_2) {
              clearTimeout(local_1_2);
            }
            try {
              v1 = local_0_0.parseNTPResponse(p0.message, local_1_4, Date.now());
              local_1_0.close();
              local_1_5(v1);
            } catch (catchAcc) {
              local_1_0.close();
              local_1_1(catchAcc);
            }
          });
        });
        acc.catch(function (p0) {
          if (local_1_2) {
            clearTimeout(local_1_2);
          }
          local_1_0.close();
          local_1_1(new Error("发送NTP请求失败: " + p0.message + ""));
        });
        return;
      });
    });
    return acc;
  }
  parseNTPResponse(p0, p1, p2) {
    let v2, v3, v6, v7;
    try {
      v2 = 0;
      v3 = new Uint8Array(p0);
      if ((v3[0] >> 3 & 7) !== 3 && (v3[0] >> 3 & 7) !== 4) {
        throw new Error("不支持的NTP版本: " + (v3[0] >> 3 & 7) + "");
      }
      if ((v3[0] & 7) === 4) {
        v6 = 0;
        for (v7 = 0; v7 < 4; v7 += 1) {
          v6 = v6 * 256 + v3[40 + v7];
        }
        for (v7 = 0; v7 < 4; v7 += 1) {
          v2 = v2 * 256 + v3[44 + v7];
        }
        return v6 * 1000 + Math.round(v2 * 1000 / 4294967296) - 2208988800000 + (p2 - p1) / 2 - p2;
      }
      throw new Error("NTP响应模式错误: " + (v3[0] & 7) + "");
    } catch (catchAcc) {
      throw new Error("解析NTP响应失败: " + catchAcc.message + "");
    }
  }
  async getCurrentTime() {
    let v0 = await this.getTimeOffset();
    return new Date(Date.now() + v0);
  }
}
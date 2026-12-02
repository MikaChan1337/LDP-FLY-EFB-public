/*
* class name:L&entry/src/main/ets/utils/weatherService&;
* Source code created from a .abc file.
*/
import http from "@ohos:net.http";
import textToSpeech from "@hms:ai.textToSpeech";
let local_0_0, local_0_1, local_0_2, local_0_3, local_0_4, local_0_5, local_0_6, local_0_7, local_0_8, local_0_9, local_0_10, local_0_11, local_0_12, local_0_13, local_0_14, local_0_16, local_0_17;
let local_0_18 = function (p0) {
  let v2;
  let local_1_0 = new Map();
  local_1_0.set("0", "洞");
  local_1_0.set("1", "幺");
  local_1_0.set("2", "两");
  local_1_0.set("3", "三");
  local_1_0.set("4", "四");
  local_1_0.set("5", "五");
  local_1_0.set("6", "六");
  local_1_0.set("7", "拐");
  local_1_0.set("8", "八");
  local_1_0.set("9", "九");
  v2 = function (p0) {
    let v1, v2, acc;
    let v0 = 0;
    for (v1 = ""; v0 < p0.length; v0 += 1) {
      v2 = p0.charAt(v0);
      acc = local_1_0.get(v2);
      if (acc) {
        v2 = acc;
      }
      v1 += v2;
    }
    return v1;
  };
  return p0.replace(new RegExp("\\d+", "g"), v2);
};
let local_0_19 = function (p0) {
  let v2, v3, v4;
  let v1 = new Map();
  v1.set("0", "Zero");
  v1.set("1", "One");
  v1.set("2", "Two");
  v1.set("3", "Three");
  v1.set("4", "Four");
  v1.set("5", "Five");
  v1.set("6", "Six");
  v1.set("7", "Seven");
  v1.set("8", "Eight");
  v1.set("9", "Nine");
  v2 = "";
  for (v3 = 0; v3 < p0.length; v3 += 1) {
    v4 = p0.charAt(v3);
    if (v1.has(v4)) {
      if (v2.length > 0) {
        v2 += " ";
      }
      v2 += v1.get(v4);
    } else {
      v2 += v4;
    }
  }
  return v2;
};
let local_0_15 = function (p0) {
  let acc;
  let v0 = new Map();
  v0.set("A", "ALPHA");
  v0.set("B", "BRAVO");
  v0.set("C", "CHARLIE");
  v0.set("D", "DELTA");
  v0.set("E", "ECHO");
  v0.set("F", "FOXTROT");
  v0.set("G", "GOLF");
  v0.set("H", "HOTEL");
  v0.set("I", "INDIA");
  v0.set("J", "JULIET");
  v0.set("K", "KILO");
  v0.set("L", "LIMA");
  v0.set("M", "MIKE");
  v0.set("N", "NOVEMBER");
  v0.set("O", "OSCAR");
  v0.set("P", "PAPA");
  v0.set("Q", "QUEBEC");
  v0.set("R", "ROMEO");
  v0.set("S", "SIERRA");
  v0.set("T", "TANGO");
  v0.set("U", "UNIFORM");
  v0.set("V", "VICTOR");
  v0.set("W", "WHISKEY");
  v0.set("X", "X-RAY");
  v0.set("Y", "YANKEE");
  v0.set("Z", "ZULU");
  acc = v0.get(p0);
  if (acc) {
    p0 = acc;
  }
  return p0;
};
export function createTtsEngine(p0, p1) {
  let local_1_0 = p1;
  textToSpeech.createEngine({
    "language": p0,
    "person": 0,
    "online": 1,
    "extraParams": {
      "style": "interaction-broadcast",
      "locate": p0 === "zh-CN" ? "CN" : "EN",
      "name": "EngineName",
      "focusStrategy": "share"
    }
  }, function (p0, p1) {
    if (!p0) {
      local_0_11 = p1;
      local_1_0(null, p1);
    } else {
      console.error("CreateEngine error, the code is " + p0.code + ", the message is " + p0.message + "");
      local_1_0(p0);
    }
  });
}
export async function fetchAndParseWeather(p0) {
  let v0, v3, v4 /*http*/, v5, v6, v7, v8, v9, v10, v11, v12, v13, v14, v15;
  let local_1_0, local_1_1;
  try {
    local_1_0 = http.createHttp();
    local_1_1 = "https://metar.vatsim.net/" + p0 + "";
    v0 = await new Promise(function (p0, p1) {
      let local_2_1 = p0;
      let local_2_0 = p1;
      local_1_0.request(local_1_1, function (p0, p1) {
        if (p0) {
          local_2_0(p0);
        } else {
          local_2_1(p1);
        }
      });
    });
    if (v0.responseCode === 200) {
      v6 = [];
      v4 = v0.result.split("\n");
      for (v7 = 0; v7 < v4.length; v7 += 1) {
        if (v4[v7].trim() !== "") {
          v6.push(v4[v7]);
        }
      }
      v4 = "";
      for (v7 = 0; v7 < v6.length; v7 += 1) {
        if (v6[v7].startsWith(p0)) {
          v4 = v6[v7];
          break;
        }
      }
      if (!v4) {
        return "# 查询结果\n\n未找到有效的METAR数据";
      }
      v7 = v4.split(" ");
      v3 = local_0_0(v7[1]);
      v8 = local_0_1(v7);
      v9 = v7[3];
      if (v7[3] && new RegExp("^\\d{3}V\\d{3}$").test(v7[3])) {
        v9 = v7[4];
      }
      v6 = local_0_2(v9);
      v9 = local_0_3(v7);
      v10 = local_0_4(v7);
      v12 = local_0_5(v7).temperature;
      v11 = local_0_5(v7).dewPoint;
      v13 = local_0_6(v7);
      v14 = local_0_7(v7);
      v15 = "\n中文翻译\n\n机场信息ICAO: " + v7[0] + "\n发布时间UTC: " + v3 + "\n风向风速: " + v8 + "\n能见度: " + v6 + "\n云层信息: " + v9 + "\n天气现象: " + v10 + "\n温度/露点: " + v12 + "℃ / " + v11 + "℃\n修正海压: QNH " + v13 + " 百帕\n备注信息: " + v14 + "\n生成内容仅供参考\n";
      v3 = "\nEnglish\n\nAirport: " + v7[0] + "\nIssue Time: " + v3 + "\nWind: " + v8 + "\nVisibility: " + v6 + "\nClouds: " + v9 + "\nWeather: " + v10 + "\nTemperature/Dew Point: " + v12 + "℃ / " + v11 + "℃\nQNH: " + v13 + " hPa\nRemarks: " + v14 + "\nThe generated content is for informational purposes only\n";
      v5 = local_0_8(v4, v7);
      return "\n查询结果\n\n生成内容仅供参考\nThe generated content is for informational purposes only\n\n原始 METAR 报告\n" + v4 + "\n\n中文报文翻译\n" + v15 + "\n\nEnglish\n" + v3 + "\n\nATIS播报\n" + v5 + "\n";
    }
    return "# 查询结果\n\n无法获取METAR数据，请检查ICAO代码或网络连接";
  } catch (catchAcc) {
    console.error("Error fetching METAR data:", catchAcc);
    return "# 查询结果\n\n无法获取METAR数据，请检查ICAO代码或网络连接";
  }
}
local_0_8 = function (p0, p1) {
  let v0, v1, v4, v5, v9, v10, v11, v12, v13, v14, v15, v16, v17, v18, v19, v20, v21, v22, v23, v24, v25, v26, acc;
  let v6 = local_0_1(p1);
  let v7 = p1[3];
  if (p1[3] && new RegExp("^\\d{3}V\\d{3}$").test(p1[3])) {
    v7 = p1[4];
  }
  v10 = local_0_2(v7);
  v11 = local_0_3(p1);
  v12 = local_0_4(p1);
  v13 = local_0_12(p1);
  v14 = local_0_13(p1);
  v16 = local_0_5(p1).temperature;
  v15 = local_0_5(p1).dewPoint;
  v17 = local_0_6(p1);
  v18 = local_0_15(local_0_14());
  v19 = local_0_16(p1[0]);
  v4 = local_0_17(p1[0]);
  v20 = "未知时间";
  if (p1[1] && p1[1].length >= 6) {
    v20 = p1[1].slice(2, 4);
    v21 = p1[1].slice(4, 6);
    v20 = "" + local_0_18(v20) + "" + local_0_18(v21) + "世界协调时";
  }
  v22 = "不定风";
  if (v6 !== "未知" && (v23 = v6.match(new RegExp("风向(\\d+)度，风速(\\d+)米每秒(.*)")))) {
    v22 = v23[1];
    v24 = Math.round(parseInt(v23[2]) * 0.5144);
    v23 = v23[3] ? v23[3].replace(", ", "").replace("阵风", "") : "";
    v23 = v23 ? Math.round(parseInt(v23) * 0.5144) : 0;
    v25 = "";
    v26 = v6.match(new RegExp("，风向变化(\\d+)度到(\\d+)度"));
    if (v26) {
      v25 = v26[1];
      v26 = v26[2];
      v25 = "，风向变化" + local_0_18(v25) + "度到" + local_0_18(v26) + "度";
    }
    if (v23 > 0) {
      v22 = "风向" + local_0_18(v22) + "度，风速";
      v24 = v24.toString();
      v22 = v22 + local_0_18(v24) + "米每秒，阵风";
      v23 = v23.toString();
      v22 = v22 + local_0_18(v23) + "米每秒" + v25 + "";
    } else {
      v22 = "风向" + local_0_18(v22) + "度，风速";
      v24 = v24.toString();
      v22 = v22 + local_0_18(v24) + "米每秒" + v25 + "";
    }
  }
  if (v7 === "CAVOK") {
    v24 = "CAVOK";
  } else if (v7 === "9999") {
    v24 = "大于10公里";
  } else if (v10.includes("公里")) {
    v24 = v10.match(new RegExp("([\\d.]+)公里"));
    if (v24) {
      v24 = Math.round(parseFloat(v24[1]) * 1000).toString();
      v24 = "" + local_0_18(v24) + "米";
    } else {
      v24 = v10;
    }
  } else if (v10.includes("米")) {
    v24 = v10.match(new RegExp("(\\d+)米"));
    v24 = v24 ? "" + local_0_18(v24[1]) + "米" : v10;
  } else {
    v24 = v10;
  }
  if (v11.includes("满天")) {
    acc = v11.match(new RegExp("高度(\\d+)米"));
    v11 = acc ? "密云，云底高" + local_0_18(acc[1]) + "米" : "密云";
  }
  v25 = "";
  if (v16 !== "--" && v15 !== "--") {
    v25 = v16.replace("-", "零下");
    v26 = v15.replace("-", "零下");
    v25 = "温度" + local_0_18(v25) + "摄氏度，露点" + local_0_18(v26) + "摄氏度";
  }
  v26 = v17 !== "--" ? "修正海压" + local_0_18(v17) + "百帕" : "";
  v19 = "\n" + v19 + "情报通播" + v18 + "，" + v20 + "。着陆跑道和起飞跑道信息请参考机场图。跑道状况请参考NOTAM。" + v22 + "。能见度" + v24 + "，";
  v12 = v19 + v12 + "，";
  v11 = (v12 + v11 + "。" + v25 + "，" + v26 + "。滑行道状况请参考NOTAM。首次与管制员联络时报告您已收到通播" + v18 + "。\n  ").trim();
  v12 = "Unknown time";
  if (p1[1] && p1[1].length >= 6) {
    v12 = p1[1].slice(2, 4);
    v0 = p1[1].slice(4, 6);
    v5 = "" + local_0_19(v12) + " ";
    v0 = v5 + local_0_19(v0);
    v12 = v0 + " UTC";
  }
  v0 = "Wind unknown";
  if (v6 !== "未知" && (v5 = v6.match(new RegExp("风向(\\d+)度，风速(\\d+)节(.*)")))) {
    v0 = v5[1];
    v9 = Math.round(parseInt(v5[2]) * 0.5144);
    v1 = v5[3] ? v5[3].replace(", ", "").replace("阵风", "") : "";
    v1 = v1 ? Math.round(parseInt(v1) * 0.5144) : 0;
    v5 = "";
    v6 = v6.match(new RegExp("，风向变化(\\d+)度到(\\d+)度"));
    if (v6) {
      v5 = v6[1];
      v6 = v6[2];
      v5 = "，wind varying from " + v5 + " to " + v6 + " degrees";
    }
    v0 = v1 > 0 ? "Wind " + v0 + " degrees at " + v9 + " meters per second, gusting to " + v1 + " meters per second" + v5 + "" : "Wind " + v0 + " degrees at " + v9 + " meters per second" + v5 + "";
  }
  if (v7 === "CAVOK") {
    v10 = "CAVOK";
  } else if (v7 === "9999") {
    v10 = "Visibility greater than 10 kilometers";
  } else if (v10.includes("公里")) {
    v1 = v10.match(new RegExp("([\\d.]+)公里"));
    if (v1) {
      v1 = "" + Math.round(parseFloat(v1[1]) * 1000);
      v10 = v1 + " meters";
    }
  } else {
    if (v10.includes("米") && (v1 = v10.match(new RegExp("(\\d+)米")))) {
      v10 = "" + v1[1] + " meters";
    }
  }
  v1 = "";
  if (v16 !== "--" && v15 !== "--") {
    v1 = "Temperature " + v16 + " degrees Celsius, dew point " + v15 + " degrees Celsius";
  }
  return "\n中文ATIS播报\n" + v11 + "\n\nEnglish ATIS broadcast\n" + ("\n" + v4 + " INFORMATION " + v18 + ". " + v12 + ". LANDING AND DEPARTURE RUNWAYS PLEASE REFER TO AIRPORT DIAGRAM. RUNWAY CONDITIONS PLEASE REFER TO NOTAM. " + v0 + ". VISIBILITY " + v10 + ", " + v14 + ", " + v13 + ". " + v1 + ", " + (v17 !== "--" ? "Altimeter " + v17 + " hectopascals" : "") + ". TAXIWAY CONDITIONS PLEASE REFER TO NOTAM. ADVISE ON INITIAL CONTACT YOU HAVE INFORMATION " + v18 + ".\n  ").trim() + "\n";
};
local_0_14 = function () {
  return "ABCDEFGHIJKLMNOPQRSTUVWXYZ".charAt(Math.floor(Math.random() * "ABCDEFGHIJKLMNOPQRSTUVWXYZ".length));
};
local_0_16 = function (p0) {
  let acc = local_0_9.get(p0);
  if (acc) {
    p0 = acc;
  }
  return p0;
};
local_0_17 = function (p0) {
  let acc = local_0_10.get(p0);
  if (acc) {
    p0 = acc;
  }
  return p0;
};
local_0_3 = function (p0) {
  let v2, v4, v5, v8, v9, v10, v11, v12, v13, v14, acc;
  let v1 = [];
  for (v2 = 0; v2 < p0.length; v2 += 1) {
    v4 = ["FEW", "SCT", "BKN", "OVC", "SKC", "NSC", "VV", "CLR", "CAVOK"];
    for (v5 = 0; v5 < v4.length; v5 += 1) {
      if (p0[v2].startsWith(v4[v5])) {
        v1.push(p0[v2]);
        break;
      }
    }
  }
  if (v1.length === 0) {
    return "无显著云层";
  }
  for (v2 = 0; v2 < v1.length; v2 += 1) {
    if (v1[v2] === "CAVOK") {
      return "云况和能见度良好(CAVOK)";
    }
  }
  v8 = new Map();
  v8.set("FEW", "少云");
  v8.set("SCT", "疏云");
  v8.set("BKN", "碎云");
  v8.set("OVC", "阴");
  v8.set("SKC", "无云");
  v8.set("NSC", "无显著云层");
  v8.set("CLR", "晴空(CAVOK条件)");
  v8.set("VV", "垂直能见度");
  v8.set("CB", "积云");
  v8.set("TCU", "高耸积云");
  v9 = [];
  for (v10 = 0; v10 < v1.length; v10 += 1) {
    if (v1[v10].startsWith("VV")) {
      v11 = v1[v10].slice(2);
      if (new RegExp("^\\d+$").test(v11)) {
        v11 = "垂直能见度 " + parseInt(v11) * 100 + " 英尺";
        v9.push(v11);
      } else {
        v11 = "垂直能见度 " + v11 + "";
        v9.push(v11);
      }
    } else {
      v12 = v1[v10].slice(0, 3);
      v11 = v1[v10].slice(3);
      v13 = "";
      if (v11 && (acc = new RegExp("[0-9]+[A-Z]+").test(v11)) && (v14 = v11.match(new RegExp("([0-9]+)([A-Z]+)")))) {
        v11 = v14[1];
        v13 = v14[2];
      }
      acc = v8.get(v12);
      if (acc) {
        v12 = acc;
      }
      v14 = v8.get(v13) || "";
      if (v11 && new RegExp("^\\d+$").test(v11)) {
        v11 = Math.round(parseInt(v11) * 100 * 0.3048 / 10) * 10;
        if (v13 && v14) {
          v12 = "" + v12 + "，云底高度";
          v11 = v12 + v11 + "米，有" + v14 + "";
          v9.push(v11);
        } else if (v13) {
          v14 = v9.push;
          v12 = "" + v12 + "，云底高度";
          v11 = v12 + v11 + "米，有" + v13 + "";
          v9.push(v11);
        } else {
          v14 = "";
          v12 = "" + v12 + "，云底高度";
          v11 = v12 + v11 + "米";
          v9.push(v11);
        }
      } else if (!v11) {
        v9.push(v12);
      } else if (v13 && v14) {
        v12 = "" + v12 + "，云底高度";
        v11 = v12 + v11 + "，有" + v14 + "";
        v9.push(v11);
      } else if (v13) {
        v14 = v9.push;
        v12 = "" + v12 + "，云底高度";
        v11 = v12 + v11 + "，有" + v13 + "";
        v9.push(v11);
      } else {
        v14 = "";
        v12 = "" + v12 + "，云底高度";
        v11 = v12 + v11 + "";
        v9.push(v11);
      }
    }
  }
  return v9.join("; ");
};
local_0_12 = function (p0) {
  let v2, v4, v5, v8, v9, v10, v11, v12, v13, v14, acc;
  let v1 = [];
  for (v2 = 0; v2 < p0.length; v2 += 1) {
    v4 = ["FEW", "SCT", "BKN", "OVC", "SKC", "NSC", "VV", "CLR", "CAVOK"];
    for (v5 = 0; v5 < v4.length; v5 += 1) {
      if (p0[v2].startsWith(v4[v5])) {
        v1.push(p0[v2]);
        break;
      }
    }
  }
  if (v1.length === 0) {
    return "No significant clouds";
  }
  for (v2 = 0; v2 < v1.length; v2 += 1) {
    if (v1[v2] === "CAVOK") {
      return "Clouds and visibility OK (CAVOK)";
    }
  }
  v8 = new Map();
  v8.set("FEW", "Few clouds");
  v8.set("SCT", "Scattered clouds");
  v8.set("BKN", "Broken clouds");
  v8.set("OVC", "Overcast");
  v8.set("SKC", "Sky clear");
  v8.set("NSC", "No significant clouds");
  v8.set("CLR", "Clear (CAVOK conditions)");
  v8.set("VV", "Vertical visibility");
  v9 = [];
  for (v10 = 0; v10 < v1.length; v10 += 1) {
    if (v1[v10].startsWith("VV")) {
      v11 = v1[v10].slice(2);
      if (new RegExp("^\\d+$").test(v11)) {
        v11 = "Vertical visibility " + parseInt(v11) * 100 + " feet";
        v9.push(v11);
      } else {
        v11 = "Vertical visibility " + v11 + "";
        v9.push(v11);
      }
    } else {
      v12 = v1[v10].slice(0, 3);
      v11 = v1[v10].slice(3);
      v13 = "";
      if (v11 && (acc = new RegExp("[0-9]+[A-Z]+").test(v11)) && (v14 = v11.match(new RegExp("([0-9]+)([A-Z]+)")))) {
        v11 = v14[1];
        v13 = v14[2];
      }
      acc = v8.get(v12);
      if (acc) {
        v12 = acc;
      }
      v14 = v8.get(v13) || "";
      if (v11 && new RegExp("^\\d+$").test(v11)) {
        v11 = Math.round(parseInt(v11) * 100 * 0.3048 / 10) * 10;
        if (v13 && v14) {
          v12 = "" + v12 + ", height ";
          v11 = v12 + v11 + " meters, " + v14 + "";
          v9.push(v11);
        } else if (v13) {
          v14 = v9.push;
          v12 = "" + v12 + ", height ";
          v11 = v12 + v11 + " meters, " + v13 + "";
          v9.push(v11);
        } else {
          v14 = "";
          v12 = "" + v12 + ", height ";
          v11 = v12 + v11 + " meters";
          v9.push(v11);
        }
      } else if (!v11) {
        v9.push(v12);
      } else if (v13 && v14) {
        v12 = "" + v12 + ", height ";
        v11 = v12 + v11 + ", " + v14 + "";
        v9.push(v11);
      } else if (v13) {
        v14 = v9.push;
        v12 = "" + v12 + ", height ";
        v11 = v12 + v11 + ", " + v13 + "";
        v9.push(v11);
      } else {
        v14 = "";
        v12 = "" + v12 + ", height ";
        v11 = v12 + v11 + "";
        v9.push(v11);
      }
    }
  }
  return v9.join("; ");
};
local_0_6 = function (p0) {
  let v1;
  let v0 = 0;
  for (v1 = ""; v0 < p0.length; v0 += 1) {
    if (p0[v0].startsWith("Q")) {
      v1 = p0[v0];
      break;
    }
  }
  return v1 && (v0 = v1.replace("Q", ""), new RegExp("^\\d{4}$").test(v0)) ? v0 : "--";
};
local_0_7 = function (p0) {
  let v1, v3;
  let v2 = -1;
  for (v3 = 0; v3 < p0.length; v3 += 1) {
    if (p0[v3] === "RMK") {
      v2 = v3;
      break;
    }
  }
  if (v2 === -1) {
    return "无备注信息";
  }
  v3 = [];
  for (v1 = v2 + 1; v1 < p0.length; v1 += 1) {
    v3.push(p0[v1]);
  }
  return v3.length === 0 ? "无备注信息" : v3.join(" ");
};
local_0_5 = function (p0) {
  let v0, v2;
  let v1 = "00/M00";
  for (v2 = 0; v2 < p0.length; v2 += 1) {
    if (p0[v2].includes("/")) {
      v1 = p0[v2];
      break;
    }
  }
  v1 = v1.split("/");
  v0 = v1[0];
  v1 = v1[1] || "--";
  if (v0.startsWith("M")) {
    v0 = "-" + v0.substring(1) + "";
  }
  if (v1.startsWith("M")) {
    v1 = "-" + v1.substring(1) + "";
  }
  v2 = {};
  if (v0 === "") {
    v0 = "--";
  }
  v2.temperature = v0;
  if (v1 === "") {
    v1 = "--";
  }
  v2.dewPoint = v1;
  return v2;
};
local_0_0 = function (p0) {
  if (!p0) {
    return "未知";
  }
  return "" + p0.slice(0, 2) + "日" + p0.slice(2, 4) + "时" + p0.slice(4, 6) + "分 UTC";
};
local_0_2 = function (p0) {
  let v1, v2, acc;
  if (!p0) {
    return "未知";
  }
  if (new RegExp("^\\d{3}V\\d{3}$").test(p0)) {
    return "未知";
  }
  if (p0 === "9999") {
    return "大于10公里";
  }
  if (p0 === "CAVOK") {
    return "CAVOK";
  }
  acc = !p0.includes("/");
  if (!acc && (acc = p0.split("/"), v2 = acc[0], v1 = acc[1], v2) && v1) {
    return "" + (parseInt(v2) / parseInt(v1)).toFixed(2) + "公里";
  }
  if (new RegExp("^\\d+$").test(p0)) {
    v1 = parseInt(p0);
    if (v1 >= 10000) {
      return "大于10公里";
    }
    if (v1 >= 1000) {
      return "" + (v1 / 1000).toFixed(1) + "公里";
    }
    return "" + v1 + "米";
  }
  return "" + p0 + "米";
};
local_0_4 = function (p0) {
  let v2, v3, v5, v6, v7, v8, v9, v10, v11, v12, acc;
  let v1 = new Map();
  v1.set("-", "轻微");
  v1.set("+", "强烈");
  v1.set("RE", "最近");
  v1.set("VC", "附近");
  v1.set("MI", "浅薄");
  v1.set("PR", "部分");
  v1.set("BC", "碎片");
  v1.set("DR", "低吹");
  v1.set("BL", "高吹");
  v1.set("SH", "阵雨");
  v1.set("TS", "雷暴");
  v1.set("FZ", "冻");
  v1.set("DZ", "毛毛雨");
  v1.set("RA", "雨");
  v1.set("SN", "雪");
  v1.set("SG", "冰粒");
  v1.set("IC", "冰针");
  v1.set("PL", "冰丸");
  v1.set("GR", "冰雹");
  v1.set("GS", "小冰雹/雪丸");
  v1.set("UP", "未知降水");
  v1.set("BR", "轻雾");
  v1.set("FG", "雾");
  v1.set("FU", "烟");
  v1.set("VA", "火山灰");
  v1.set("DU", "尘");
  v1.set("SA", "沙");
  v1.set("HZ", "霾");
  v1.set("PY", "喷雾");
  v1.set("PO", "尘卷风");
  v1.set("SQ", "飑");
  v1.set("FC", "漏斗云(龙卷风)");
  v1.set("SS", "沙暴");
  v1.set("DS", "尘暴");
  v2 = [];
  for (v3 = 0; v3 < p0.length; v3 += 1) {
    v5 = Array.from(v1.keys());
    v6 = false;
    for (v7 = 0; v7 < v5.length; v7 += 1) {
      if (p0[v3].includes(v5[v7])) {
        v6 = true;
        break;
      }
    }
    v8 = new RegExp("^\\d{6}Z?$").test(p0[v3]);
    if (v6) {
      v6 = !p0[v3].includes("KT");
    }
    if (v6) {
      v6 = !p0[v3].includes("/");
    }
    if (v6) {
      v6 = !v8;
    }
    if (v6) {
      if (!p0[v3].startsWith("Q")) {
        v2.push(p0[v3]);
      }
    }
  }
  if (v2.length === 0) {
    return "无重要天气";
  }
  v6 = [];
  for (v7 = 0; v7 < v2.length; v7 += 1) {
    v10 = "";
    v9 = 0;
    while (v9 < v2[v7].length) {
      v11 = v2[v7].charAt(v9);
      if (v11 === "-" || (v11 = v2[v7].charAt(v9), v11 === "+")) {
        v10 += v1.get(v2[v7].charAt(v9)) || v2[v7].charAt(v9);
        v9 += 1;
      } else {
        if (v9 + 1 < v2[v7].length && (v12 = v9 + 2, acc = v2[v7].substring(v9, v9 + 2), v11 = acc, v1.has(acc))) {
          v12 = v10 ? " " : "";
          acc = v1.get(v11);
          if (acc) {
            v11 = acc;
          }
          v10 += v12 + v11;
          v9 += 2;
        } else {
          if (v9 + 2 < v2[v7].length && (v12 = v9 + 3, acc = v2[v7].substring(v9, v9 + 3), v11 = acc, v1.has(acc))) {
            v12 = v10 ? " " : "";
            acc = v1.get(v11);
            if (acc) {
              v11 = acc;
            }
            v10 += v12 + v11;
            v9 += 3;
          } else {
            v9 += 1;
          }
        }
      }
    }
    v6.push(v10 || v2[v7]);
  }
  return v6.join(", ");
};
local_0_13 = function (p0) {
  let v2, v3, v5, v6, v7, v8, v9, v10, v11, v12, acc;
  let v1 = new Map();
  v1.set("-", "Light");
  v1.set("+", "Heavy");
  v1.set("VC", "In the vicinity");
  v1.set("MI", "Shallow");
  v1.set("PR", "Partial");
  v1.set("BC", "Patches");
  v1.set("DR", "Low drifting");
  v1.set("BL", "Blowing");
  v1.set("SH", "Shower");
  v1.set("TS", "Thunderstorm");
  v1.set("FZ", "Freezing");
  v1.set("DZ", "Drizzle");
  v1.set("RA", "Rain");
  v1.set("SN", "Snow");
  v1.set("SG", "Snow grains");
  v1.set("IC", "Ice crystals");
  v1.set("PL", "Ice pellets");
  v1.set("GR", "Hail");
  v1.set("GS", "Small hail/snow pellets");
  v1.set("UP", "Unknown precipitation");
  v1.set("BR", "Mist");
  v1.set("FG", "Fog");
  v1.set("FU", "Smoke");
  v1.set("VA", "Volcanic ash");
  v1.set("DU", "Dust");
  v1.set("SA", "Sand");
  v1.set("HZ", "Haze");
  v1.set("PY", "Spray");
  v1.set("PO", "Dust/sand whirls");
  v1.set("SQ", "Squall");
  v1.set("FC", "Funnel cloud (tornado)");
  v1.set("SS", "Sandstorm");
  v1.set("DS", "Dust storm");
  v2 = [];
  for (v3 = 0; v3 < p0.length; v3 += 1) {
    v5 = Array.from(v1.keys());
    v6 = false;
    for (v7 = 0; v7 < v5.length; v7 += 1) {
      if (p0[v3].includes(v5[v7])) {
        v6 = true;
        break;
      }
    }
    v8 = new RegExp("^\\d{6}Z?$").test(p0[v3]);
    if (v6) {
      v6 = !p0[v3].includes("KT");
    }
    if (v6) {
      v6 = !p0[v3].includes("/");
    }
    if (v6) {
      v6 = !v8;
    }
    if (v6) {
      if (!p0[v3].startsWith("Q")) {
        v2.push(p0[v3]);
      }
    }
  }
  if (v2.length === 0) {
    return "No significant weather";
  }
  v6 = [];
  for (v7 = 0; v7 < v2.length; v7 += 1) {
    v10 = "";
    v9 = 0;
    while (v9 < v2[v7].length) {
      v11 = v2[v7].charAt(v9);
      if (v11 === "-" || (v11 = v2[v7].charAt(v9), v11 === "+")) {
        v10 += v1.get(v2[v7].charAt(v9)) || v2[v7].charAt(v9);
        v9 += 1;
      } else {
        if (v9 + 1 < v2[v7].length && (v12 = v9 + 2, acc = v2[v7].substring(v9, v9 + 2), v11 = acc, v1.has(acc))) {
          v12 = v10 ? " " : "";
          acc = v1.get(v11);
          if (acc) {
            v11 = acc;
          }
          v10 += v12 + v11;
          v9 += 2;
        } else {
          if (v9 + 2 < v2[v7].length && (v12 = v9 + 3, acc = v2[v7].substring(v9, v9 + 3), v11 = acc, v1.has(acc))) {
            v12 = v10 ? " " : "";
            acc = v1.get(v11);
            if (acc) {
              v11 = acc;
            }
            v10 += v12 + v11;
            v9 += 3;
          } else {
            v9 += 1;
          }
        }
      }
    }
    v6.push(v10 || v2[v7]);
  }
  return v6.join(", ");
};
local_0_1 = function (p0) {
  let v2, v5, acc;
  let v0 = 0;
  let v1 = "";
  for (v2 = 0; v2 < p0.length; v2 += 1) {
    if (p0[v2].includes("KT")) {
      v1 = p0[v2];
      break;
    }
  }
  acc = !!v1;
  if (!acc && (v1 = p0[2], !p0[2])) {
    v1 = "";
  }
  v2 = 5;
  if (!v1 || v1.length < 5) {
    return "未知";
  }
  if (v1 === "00000KT") {
    return "静风";
  }
  if (v1.startsWith("VRB")) {
    v0 = v1.slice(3, v2);
    v1 = v1.match(new RegExp("G(\\d{2})"));
    return "不定风，风速" + v0 + "米每秒" + (v1 ? ", 阵风" + v1[1] + "米每秒" : "") + "";
  }
  v5 = v1.slice(0, 3);
  v2 = v1.slice(3, v2);
  v1 = v1.match(new RegExp("G(\\d{2})"));
  v1 = v1 ? ", 阵风" + v1[1] + "米每秒" : "";
  if (v5 === "VRB") {
    v2 = "不定风，风速" + v2 + "米每秒";
    v1 = v2 + v1 + "";
  } else {
    v2 = "风向" + v5 + "度，风速" + v2 + "米每秒";
    v1 = v2 + v1 + "";
  }
  for (v2 = 0; v2 < p0.length; v2 += 1) {
    if (p0[v2] && new RegExp("^\\d{3}V\\d{3}$").test(p0[v2])) {
      v0 = p0[v2].slice(v0, 3);
      v2 = p0[v2].slice(4, 7);
      v0 = "，风向变化" + v0 + "度到" + v2;
      v1 += v0 + "度";
      break;
    }
  }
  return v1;
};
export function speakText(p0, p1, p2, p3) {
  let local_1_0 = p3;
  p1.setListener({
    "onStart": function (p0, p1) {
      console.log("TTS onStart");
      if (local_1_0) {
        local_1_0("start");
      }
    },
    "onComplete": function (p0, p1) {
      console.log("TTS onComplete");
      if (local_1_0) {
        local_1_0("complete");
      }
    },
    "onStop": function (p0, p1) {
      console.log("TTS onStop");
      if (local_1_0) {
        local_1_0("stop");
      }
    },
    "onData": function (p0, p1, p2) {
      console.log("TTS onData");
    },
    "onError": function (p0, p1, p2) {
      console.log("TTS onError: " + p1 + " - " + p2 + "");
      if (local_1_0) {
        local_1_0("error");
      }
    }
  });
  p1.speak(p0, {
    "requestId": "atis-" + Date.now(),
    "extraParams": {
      "queueMode": 0,
      "speed": 1,
      "volume": 2,
      "pitch": 1,
      "languageContext": p2,
      "audioType": "pcm",
      "soundChannel": 3,
      "playType": 1,
      "focusStrategy": "share"
    }
  });
}
export function stopTts(p0) {
  if (!p0) {
    p0 = local_0_11;
  }
  if (p0) {
    try {
      if (p0.isBusy()) {
        p0.stop();
      }
      p0.shutdown();
    } catch (catchAcc) {
      console.error("The ttsEngine invoke error, the code is " + catchAcc.code + ", the message is " + catchAcc.message + "");
    }
  }
}
local_0_11 = undefined;
local_0_9 = new Map();
local_0_9.set("ZGGG", "广州白云国际机场");
local_0_9.set("ZGSZ", "深圳宝安国际机场");
local_0_9.set("ZSHC", "杭州萧山国际机场");
local_0_9.set("ZSPD", "上海浦东国际机场");
local_0_9.set("ZSSS", "上海虹桥国际机场");
local_0_9.set("ZBAA", "北京首都国际机场");
local_0_9.set("ZBAD", "北京大兴国际机场");
local_0_9.set("ZUUU", "成都双流国际机场");
local_0_9.set("ZUCD", "成都天府国际机场");
local_0_9.set("ZLXY", "西安咸阳国际机场");
local_0_9.set("ZUCK", "重庆江北国际机场");
local_0_9.set("ZSCN", "南昌昌北国际机场");
local_0_9.set("ZGOW", "汕头外砂机场");
local_0_9.set("ZJHK", "海口美兰国际机场");
local_0_9.set("ZJSY", "三亚凤凰国际机场");
local_0_9.set("ZPPP", "昆明长水国际机场");
local_0_9.set("ZWWW", "乌鲁木齐地窝堡国际机场");
local_0_9.set("ZBTJ", "天津滨海国际机场");
local_0_9.set("ZBYN", "太原武宿国际机场");
local_0_9.set("ZBCF", "呼和浩特白塔国际机场");
local_0_9.set("ZBSJ", "石家庄正定国际机场");
local_0_9.set("ZBDT", "唐山三女河机场");
local_0_9.set("ZBHH", "哈尔滨太平国际机场");
local_0_9.set("ZYCC", "长春龙嘉国际机场");
local_0_9.set("ZYTL", "大连周水子国际机场");
local_0_9.set("ZSSZ", "苏州光福机场");
local_0_9.set("ZSNJ", "南京禄口国际机场");
local_0_9.set("ZSFZ", "福州长乐国际机场");
local_0_9.set("ZSAM", "厦门高崎国际机场");
local_0_9.set("ZGHA", "长沙黄花国际机场");
local_0_9.set("ZGNN", "南宁吴圩国际机场");
local_0_9.set("ZJQH", "西宁曹家堡机场");
local_0_9.set("ZLIC", "银川河东国际机场");
local_0_9.set("ZBCZ", "长治王村机场");
local_0_9.set("ZBOW", "鄂尔多斯伊金霍洛机场");
local_0_9.set("ZYJM", "佳木斯东郊机场");
local_0_9.set("ZSWZ", "温州龙湾国际机场");
local_0_9.set("ZSXZ", "徐州观音机场");
local_0_9.set("ZSLY", "临沂沭埠岭机场");
local_0_9.set("ZSDY", "东营胜利机场");
local_0_9.set("ZSJN", "济南遥墙国际机场");
local_0_9.set("ZSQD", "青岛胶东国际机场");
local_0_9.set("ZSYT", "烟台蓬莱国际机场");
local_0_9.set("ZSLG", "连云港白塔埠机场");
local_0_9.set("ZSNB", "宁波栎社国际机场");
local_0_9.set("ZSTX", "台州路桥机场");
local_0_9.set("ZSWY", "武夷山机场");
local_0_9.set("ZGKL", "揭阳潮汕国际机场");
local_0_9.set("ZGCD", "常德桃花源机场");
local_0_9.set("ZGFS", "佛山沙堤机场");
local_0_9.set("ZKPY", "平壤顺安国际机场");
local_0_9.set("ZKWS", "元山机场");
local_0_9.set("ZLJQ", "嘉峪关机场");
local_0_9.set("ZLLL", "兰州中川国际机场");
local_0_9.set("ZLXN", "西宁曹家堡机场");
local_0_9.set("ZLYA", "延安二十里铺机场");
local_0_9.set("ZLYL", "榆林榆阳机场");
local_0_9.set("ZMUB", "乌兰巴托成吉思汗国际机场");
local_0_9.set("ZPBS", "鞍山腾鳌机场");
local_0_9.set("ZPCN", "长海大长山岛机场");
local_0_9.set("ZPDH", "丹东浪头机场");
local_0_9.set("ZPMS", "满洲里西郊机场");
local_0_9.set("ZSCG", "常州奔牛国际机场");
local_0_9.set("ZSFY", "阜阳西关机场");
local_0_9.set("ZSGZ", "赣州黄金机场");
local_0_9.set("ZSJD", "建德千岛湖机场");
local_0_9.set("ZSLC", "合肥骆岗国际机场");
local_0_9.set("ZSLQ", "黄山屯溪国际机场");
local_0_9.set("ZSNT", "南通兴东国际机场");
local_0_9.set("ZSQZ", "泉州晋江国际机场");
local_0_9.set("ZUGY", "贵阳龙洞堡国际机场");
local_0_9.set("ZULS", "拉萨贡嘎机场");
local_0_9.set("ZUMY", "绵阳南郊机场");
local_0_9.set("ZUSC", "遂宁安居机场");
local_0_9.set("ZUXC", "西昌青山机场");
local_0_9.set("ZUYB", "宜宾菜坝机场");
local_0_9.set("ZUZY", "遵义新舟机场");
local_0_9.set("ZWDZ", "大足石刻机场");
local_0_9.set("ZWKC", "库车龟兹机场");
local_0_9.set("ZWSH", "莎车叶尔羌机场");
local_0_9.set("ZWTN", "吐鲁番交河机场");
local_0_9.set("ZWUQ", "塔中机场");
local_0_9.set("ZYYJ", "延吉朝阳川机场");
local_0_9.set("ZYAS", "鞍山腾鳌机场");
local_0_9.set("ZYCY", "朝阳机场");
local_0_9.set("ZYDD", "丹东浪头机场");
local_0_9.set("ZYFY", "抚远东极机场");
local_0_9.set("ZYHB", "哈尔滨太平国际机场");
local_0_9.set("ZYHE", "黑河瑷珲机场");
local_0_9.set("ZYPD", "鸡西兴凯湖机场");
local_0_9.set("ZYMD", "牡丹江海浪机场");
local_0_9.set("ZYQQ", "齐齐哈尔三家子机场");
local_0_10 = new Map();
local_0_10.set("ZGGG", "Guangzhou Baiyun International Airport");
local_0_10.set("ZGSZ", "Shenzhen Baoan International Airport");
local_0_10.set("ZSHC", "Hangzhou Xiaoshan International Airport");
local_0_10.set("ZSPD", "Shanghai Pudong International Airport");
local_0_10.set("ZSSS", "Shanghai Hongqiao International Airport");
local_0_10.set("ZBAA", "Beijing Capital International Airport");
local_0_10.set("ZBAD", "Beijing Daxing International Airport");
local_0_10.set("ZUUU", "Chengdu Shuangliu International Airport");
local_0_10.set("ZUCD", "Chengdu Tianfu International Airport");
local_0_10.set("ZLXY", "Xian Xianyang International Airport");
local_0_10.set("ZUCK", "Chongqing Jiangbei International Airport");
local_0_10.set("ZSCN", "Nanchang Changbei International Airport");
local_0_10.set("ZGOW", "Shantou Waisha Airport");
local_0_10.set("ZJHK", "Haikou Meilan International Airport");
local_0_10.set("ZJSY", "Sanya Phoenix International Airport");
local_0_10.set("ZPPP", "Kunming Changshui International Airport");
local_0_10.set("ZWWW", "Urumqi Diwopu International Airport");
local_0_10.set("ZBTJ", "Tianjin Binhai International Airport");
local_0_10.set("ZBYN", "Taiyuan Wusu International Airport");
local_0_10.set("ZBCF", "Hohhot Baita International Airport");
local_0_10.set("ZBSJ", "Shijiazhuang Zhengding International Airport");
local_0_10.set("ZBDT", "Tangshan Sannühe Airport");
local_0_10.set("ZBHH", "Harbin Taiping International Airport");
local_0_10.set("ZYCC", "Changchun Longjia International Airport");
local_0_10.set("ZYTL", "Dalian Zhoushuizi International Airport");
local_0_10.set("ZSSZ", "Suzhou Guangfu Airport");
local_0_10.set("ZSNJ", "Nanjing Lukou International Airport");
local_0_10.set("ZSFZ", "Fuzhou Changle International Airport");
local_0_10.set("ZSAM", "Xiamen Gaoqi International Airport");
local_0_10.set("ZGHA", "Changsha Huanghua International Airport");
local_0_10.set("ZGNN", "Nanning Wuxu International Airport");
local_0_10.set("ZJQH", "Xining Caojiapu Airport");
local_0_10.set("ZLIC", "Yinchuan Hedong International Airport");
local_0_10.set("ZBCZ", "Changzhi Wangcun Airport");
local_0_10.set("ZBOW", "Ordos Ejin Horo Airport");
local_0_10.set("ZYJM", "Jiamusi Dongjiao Airport");
local_0_10.set("ZSWZ", "Wenzhou Longwan International Airport");
local_0_10.set("ZSXZ", "Xuzhou Guanyin Airport");
local_0_10.set("ZSLY", "Linyi Shubuling Airport");
local_0_10.set("ZSDY", "Dongying Shengli Airport");
local_0_10.set("ZSJN", "Jinan Yaoqiang International Airport");
local_0_10.set("ZSQD", "Qingdao Jiaodong International Airport");
local_0_10.set("ZSYT", "Yantai Penglai International Airport");
local_0_10.set("ZSLG", "Lianyungang Baitabu Airport");
local_0_10.set("ZSNB", "Ningbo Lishe International Airport");
local_0_10.set("ZSTX", "Taizhou Luqiao Airport");
local_0_10.set("ZSWY", "Wuyishan Airport");
local_0_10.set("ZGKL", "Jieyang Chaoshan International Airport");
local_0_10.set("ZGCD", "Changde Taohuayuan Airport");
local_0_10.set("ZGFS", "Foshan Shadi Airport");
local_0_10.set("ZKPY", "Pyongyang Sunan International Airport");
local_0_10.set("ZKWS", "Wonsan Airport");
local_0_10.set("ZLJQ", "Jiayuguan Airport");
local_0_10.set("ZLLL", "Lanzhou Zhongchuan International Airport");
local_0_10.set("ZLXN", "Xining Caojiapu Airport");
local_0_10.set("ZLYA", "Yan'an Ershilipu Airport");
local_0_10.set("ZLYL", "Yulin Yuyang Airport");
local_0_10.set("ZMUB", "Ulaanbaatar Chinggis Khaan International Airport");
local_0_10.set("ZPBS", "Anshan Teng'ao Airport");
local_0_10.set("ZPCN", "Changhai Dachangshan Island Airport");
local_0_10.set("ZPDH", "Dandong Langtou Airport");
local_0_10.set("ZPMS", "Manzhouli Xijiao Airport");
local_0_10.set("ZSCG", "Changzhou Benniu Airport");
local_0_10.set("ZSFY", "Fuyang Xiguan Airport");
local_0_10.set("ZSGZ", "Ganzhou Huangjin Airport");
local_0_10.set("ZSJD", "Jiande Qiandaohu Airport");
local_0_10.set("ZSLC", "Hefei Luogang International Airport");
local_0_10.set("ZSLQ", "Huangshan Tunxi International Airport");
local_0_10.set("ZSNT", "Nantong Xingdong Airport");
local_0_10.set("ZSQZ", "Quanzhou Jinjiang Airport");
local_0_10.set("ZUGY", "Guiyang Longdongbao International Airport");
local_0_10.set("ZULS", "Lhasa Gonggar Airport");
local_0_10.set("ZUMY", "Mianyang Nanshan Airport");
local_0_10.set("ZUSC", "Suining Anju Airport");
local_0_10.set("ZUXC", "Xichang Qingshan Airport");
local_0_10.set("ZUYB", "Yibin Caiba Airport");
local_0_10.set("ZUZY", "Zunyi Xinzhou Airport");
local_0_10.set("ZWDZ", "Dazu Shike Airport");
local_0_10.set("ZWKC", "Kuqa Qiuci Airport");
local_0_10.set("ZWSH", "Shache Yarkant Airport");
local_0_10.set("ZWTN", "Turpan Jiaohe Airport");
local_0_10.set("ZWUQ", "Tazhong Airport");
local_0_10.set("ZYYJ", "Yanji Chaoyangchuan Airport");
local_0_10.set("ZYAS", "Anshan Teng'ao Airport");
local_0_10.set("ZYCY", "Chaoyang Airport");
local_0_10.set("ZYDD", "Dandong Langtou Airport");
local_0_10.set("ZYFY", "Fuyuan Dongji Airport");
local_0_10.set("ZYHB", "Harbin Taiping International Airport");
local_0_10.set("ZYHE", "Heihe Aihui Airport");
local_0_10.set("ZYPD", "Jixi Xingkaihu Airport");
local_0_10.set("ZYMD", "Mudanjiang Hailang Airport");
local_0_10.set("ZYQQ", "Qiqihar Sanjiazi Airport");
/*
* class name:L&entry/src/main/ets/pages/CheckListPage&;
* Source code created from a .abc file.
*/
import { HdsNavigation } from "@hms:hds.hdsBaseComponent";
import { HdsNavigationTitleMode } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import dataPreferences from "@ohos:data.preferences";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import motion from "@ohos:multimodalAwareness.motion";
import photoAccessHelper from "@ohos:file.photoAccessHelper";
let v0, v1, v2, v3;
let local_0_0;
if (!("finalizeConstruction" in ViewPU.prototype)) {
  Reflect.set(ViewPU.prototype, "finalizeConstruction", function () {});
}
v0 = [];
v1 = {
  "name": "A320系列",
  "categories": null
};
v2 = [];
v3 = {
  "id": "preflight",
  "name": "起动前",
  "items": [{
    "id": "1",
    "title": "飞机接收·············执行",
    "status": "pending"
  }, {
    "id": "2",
    "title": "驾驶舱准备·············完成（B）",
    "status": "pending"
  }, {
    "id": "3",
    "title": "起落架销子和管套·············取下收好",
    "status": "pending"
  }, {
    "id": "4",
    "title": "旅客信号牌·············开/自动",
    "status": "pending"
  }, {
    "id": "5",
    "title": "ADIRS·············NAV方式",
    "status": "pending"
  }, {
    "id": "6",
    "title": "燃油量·············__吨，平衡",
    "status": "pending"
  }, {
    "id": "7",
    "title": "起飞数据·············输好(B)",
    "status": "pending"
  }, {
    "id": "8",
    "title": "气压基准·············__调好(B)",
    "status": "pending"
  }, {
    "id": "9",
    "title": "#高度表指示·············检查记录",
    "status": "pending"
  }, {
    "id": "10",
    "title": "【RNP1离场准备程序········按需完成】",
    "status": "pending"
  }, {
    "id": "11",
    "title": "LVO运行所需设备·············正常[SKIP]",
    "status": "pending"
  }, {
    "id": "12",
    "title": "机组IVO资格·············有效[SKIP]",
    "status": "pending"
  }, {
    "id": "13",
    "title": "签派放行·············证实[SKIP]",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "允许推出/起动后:",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "14",
    "title": "侧窗/舱门·············关好/预位(B)",
    "status": "pending"
  }, {
    "id": "15",
    "title": "防撞灯·············开",
    "status": "pending"
  }, {
    "id": "16",
    "title": "推力手柄·············慢车",
    "status": "pending"
  }, {
    "id": "17",
    "title": "停留刹车·············按需",
    "status": "pending"
  }, {
    "id": "18",
    "title": "应答机·············按需",
    "status": "pending"
  }]
};
v2[0] = v3;
v3 = {
  "id": "beforeStart",
  "name": "起动后",
  "items": [{
    "id": "19",
    "title": "防冰·············按需",
    "status": "pending"
  }, {
    "id": "20",
    "title": "ECAM状态·············检查",
    "status": "pending"
  }, {
    "id": "21",
    "title": "俯仰配平·············__%调好",
    "status": "pending"
  }, {
    "id": "22",
    "title": "方向舵配平·············零",
    "status": "pending"
  }, {
    "id": "23",
    "title": "【RNP按钮（若安装）·············开】",
    "status": "pending"
  }, {
    "id": "24",
    "title": "【GPS PRIMARY·············主用】",
    "status": "pending"
  }, {
    "id": "25",
    "title": "【GPS 1+2·············NAV】",
    "status": "pending"
  }, {
    "id": "26",
    "title": "【FMA NAV方式·············预位】",
    "status": "pending"
  }, {
    "id": "27",
    "title": "飞行操纵·············检查(B)",
    "status": "pending"
  }, {
    "id": "28",
    "title": "飞行仪表·············检查(B)",
    "status": "pending"
  }, {
    "id": "30",
    "title": "简令·············证实",
    "status": "pending"
  }, {
    "id": "31",
    "title": "襟翼设置·············形态__(B)",
    "status": "pending"
  }, {
    "id": "32",
    "title": "V1.VR.V2/灵活温度·············__(B)",
    "status": "pending"
  }, {
    "id": "33",
    "title": "PWS·············自动",
    "status": "pending"
  }, {
    "id": "34",
    "title": "ECAM备忘·············起飞无蓝字",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "• 自动刹车最大\n• 旅客信号牌接通\n• 客舱准备好（若安装）\n• 扰流板预位\n• 襟翼起飞位\n• 起飞形态正常",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "35",
    "title": "TCAS·············TA/RA或TA",
    "status": "pending"
  }, {
    "id": "36",
    "title": "跑道识别·············__确认",
    "status": "pending"
  }, {
    "id": "37",
    "title": "客舱机组·············通知",
    "status": "pending"
  }, {
    "id": "38",
    "title": "空调组件·············按需",
    "status": "pending"
  }, {
    "id": "39",
    "title": "发动机方式选择·············按需",
    "status": "pending"
  }, {
    "id": "40",
    "title": "起飞跑道最小RVR·············确认[SKIP]",
    "status": "pending"
  }]
};
v2[1] = v3;
v3 = {
  "id": "After takeoff/climb",
  "name": "起飞后/爬升",
  "items": [{
    "id": "41",
    "title": "起落架·············收上",
    "status": "pending"
  }, {
    "id": "42",
    "title": "襟翼·············收上",
    "status": "pending"
  }, {
    "id": "43",
    "title": "空调组件·············1+2开",
    "status": "pending"
  }, {
    "id": "44",
    "title": "气压基准·············__调好(B)",
    "status": "pending"
  }, {
    "id": "45",
    "title": "#高度表指示·············交叉检查",
    "status": "pending"
  }]
};
v2[2] = v3;
v2[3] = {
  "id": "Flat flight cruise#",
  "name": "平飞巡航#",
  "items": [{
    "id": "46",
    "title": "高度表指示·············交叉检查",
    "status": "pending"
  }, {
    "id": "47",
    "title": "【导航精度（RNP符合性）·····检查】",
    "status": "pending"
  }]
};
v3 = {
  "id": "decline",
  "name": "下降",
  "items": [{
    "id": "48",
    "title": "MCDU·············输好",
    "status": "pending"
  }, {
    "id": "49",
    "title": "ECAM·············检查",
    "status": "pending"
  }, {
    "id": "50",
    "title": "进近简令·············完成",
    "status": "pending"
  }, {
    "id": "51",
    "title": "【RNP按钮（若安装········开）】",
    "status": "pending"
  }, {
    "id": "52",
    "title": "【进程页面RNP精度········PF监控】",
    "status": "pending"
  }, {
    "id": "53",
    "title": "LVO运行所需设备·············正常[SKIP]",
    "status": "pending"
  }, {
    "id": "54",
    "title": "机组LVO资格·············有效[SKIP]",
    "status": "pending"
  }, {
    "id": "55",
    "title": "机场LVO程序·············运行[SKIP]",
    "status": "pending"
  }]
};
v2[4] = v3;
v3 = {
  "id": "Approach",
  "name": "进近",
  "items": [{
    "id": "56",
    "title": "安全带灯·············开",
    "status": "pending"
  }, {
    "id": "57",
    "title": "气压基准·············__调好(B)",
    "status": "pending"
  }, {
    "id": "58",
    "title": "【GPS1+2·············NAV】",
    "status": "pending"
  }, {
    "id": "59",
    "title": "【高度表指示·············交叉检查】",
    "status": "pending"
  }, {
    "id": "60",
    "title": "MINIMUN·············__调好(B)",
    "status": "pending"
  }, {
    "id": "61",
    "title": "发动机方式选择·············按需",
    "status": "pending"
  }]
};
v2[5] = v3;
v3 = {
  "id": "Landing",
  "name": "着陆",
  "items": [{
    "id": "62",
    "title": "客舱机组·············通知",
    "status": "pending"
  }, {
    "id": "63",
    "title": "自动推力·············SPEED/OFF",
    "status": "pending"
  }, {
    "id": "64",
    "title": "复飞高度·············__调好",
    "status": "pending"
  }, {
    "id": "65",
    "title": "自动刹车·············__证实",
    "status": "pending"
  }, {
    "id": "66",
    "title": "ECAM备忘·············着陆无蓝字",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "• 起落架放下\n• 旅客信号牌接通\n• 客舱准备好（若安装）\n• 扰流板预位\n• 襟翼着陆位",
    "status": "pending",
    "isReminder": true
  }]
};
v2[6] = v3;
v3 = {
  "id": "afterLanding",
  "name": "着陆后",
  "items": [{
    "id": "67",
    "title": "襟翼···········收上/保留（怀疑污染时）",
    "status": "pending"
  }, {
    "id": "68",
    "title": "扰流板·············解除预位",
    "status": "pending"
  }, {
    "id": "69",
    "title": "雷达·············关",
    "status": "pending"
  }, {
    "id": "70",
    "title": "PWS·············关",
    "status": "pending"
  }, {
    "id": "71",
    "title": "APU·············起动",
    "status": "pending"
  }, {
    "id": "72",
    "title": "单发滑行·············按需",
    "status": "pending"
  }]
};
v2[7] = v3;
v3 = {
  "id": "Stop",
  "name": "停机",
  "items": [{
    "id": "73",
    "title": "APU引气·············开",
    "status": "pending"
  }, {
    "id": "74",
    "title": "发动机·············关",
    "status": "pending"
  }, {
    "id": "75",
    "title": "安全灯带·············关",
    "status": "pending"
  }, {
    "id": "76",
    "title": "外部灯光·············按需",
    "status": "pending"
  }, {
    "id": "77",
    "title": "燃油泵·············关",
    "status": "pending"
  }, {
    "id": "78",
    "title": "停留刹车和轮挡··········按需",
    "status": "pending"
  }, {
    "id": "79",
    "title": "考虑大雨·············按需",
    "status": "pending"
  }]
};
v2[8] = v3;
v3 = {
  "id": "leave",
  "name": "离机安全",
  "items": [{
    "id": "80",
    "title": "ADIRS·············关",
    "status": "pending"
  }, {
    "id": "81",
    "title": "氧气·············关",
    "status": "pending"
  }, {
    "id": "82",
    "title": "APU引气·············关",
    "status": "pending"
  }, {
    "id": "83",
    "title": "紧急出口灯·············关",
    "status": "pending"
  }, {
    "id": "84",
    "title": "禁止吸烟灯·············关",
    "status": "pending"
  }, {
    "id": "85",
    "title": "APU和电瓶··········按需",
    "status": "pending"
  }, {
    "id": "86",
    "title": "考虑寒冷天气·············按需",
    "status": "pending"
  }]
};
v2[9] = v3;
v3 = {
  "id": "around leave",
  "name": "地面紧急撤离（按需使用）",
  "items": [{
    "id": "87",
    "title": "飞机/停留刹车·············停住/刹上",
    "status": "pending"
  }, {
    "id": "88",
    "title": "ATC（VHF1）·············通知",
    "status": "pending"
  }, {
    "id": "89",
    "title": "客舱机组（用PA系统）·············警戒",
    "status": "pending"
  }, {
    "id": "90",
    "title": "压差（建议在使用人工客舱增压时）·····检查为零",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "如果不为零，则调好方式选择为人工及垂直速度控制向上最大",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "91",
    "title": "所有发动机主电门·············OFF",
    "status": "pending"
  }, {
    "id": "92",
    "title": "灭火按钮（所有发动机和APU）··········按压",
    "status": "pending"
  }, {
    "id": "92",
    "title": "灭火瓶（所有发动机和APU）·············按需",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "若要求撤离；",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "94",
    "title": "撤离·············开始",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "若不要求撤离；",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "95",
    "title": "客舱通知机组和旅客（用PA系统）·············通知",
    "status": "pending"
  }]
};
v2[10] = v3;
v3 = {
  "id": "around Landing emg",
  "name": "紧急着陆（双发失效）（按需使用）",
  "items": [{
    "id": "reminder",
    "title": "接近地面时失去推力后如果无法保持高度，执行下列程序",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "reminder",
    "title": "水上迫降：",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "96",
    "title": "APU·············起动",
    "status": "pending"
  }, {
    "id": "97",
    "title": "起落架·············收上",
    "status": "pending"
  }, {
    "id": "98",
    "title": "襟翼手柄·············2",
    "status": "pending"
  }, {
    "id": "99",
    "title": "VAPP·············确定",
    "status": "pending"
  }, {
    "id": "100",
    "title": "水上迫降按钮·············开",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "500 ft AGL或以下：",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "101",
    "title": "防撞姿势·············下令",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "拉平：\n以最小V/S接水\n目标俯仰姿态11°",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "102",
    "title": "襟翼·············打开",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "接水时：",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "103",
    "title": "全部发动机主电门········关",
    "status": "pending"
  }, {
    "id": "104",
    "title": "APU主电门·············关",
    "status": "pending"
  }, {
    "id": "105",
    "title": "紧急撤离程序·············执行",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "迫降：",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "106",
    "title": "APU·············起动",
    "status": "pending"
  }, {
    "id": "107",
    "title": "襟翼手柄·············2",
    "status": "pending"
  }, {
    "id": "108",
    "title": "VAPP·············确定",
    "status": "pending"
  }, {
    "id": "109",
    "title": "扰流板·············预位",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "最迟在1000ft AGL：",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "110",
    "title": "起落架·············重力放下",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "500ft AGL或以下：",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "111",
    "title": "防撞姿势·············下令",
    "status": "pending"
  }, {
    "id": "reminder",
    "title": "拉平\n以最小 V/S 接地：",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "reminder",
    "title": "接地时：",
    "status": "pending",
    "isReminder": true
  }, {
    "id": "112",
    "title": "全部发动机主电门············关",
    "status": "pending"
  }, {
    "id": "113",
    "title": "APU主电门········关",
    "status": "pending"
  }, {
    "id": "114",
    "title": "紧急撤离程序·············执行",
    "status": "pending"
  }]
};
v2[11] = v3;
v1.categories = v2;
v0[0] = v1;
v1 = {
  "name": "B737NG系列",
  "categories": null
};
v2 = [];
v3 = {
  "id": "preflight",
  "name": "飞行前检查",
  "items": [{
    "id": "1",
    "title": "哨子，空速套管·············取下 C",
    "status": "pending"
  }, {
    "id": "2",
    "title": "移动电话·············关闭 A",
    "status": "pending"
  }, {
    "id": "3",
    "title": "氧气·············测试，100% A",
    "status": "pending"
  }, {
    "id": "4",
    "title": "导航/仪表转换电门·············正常/自动 R",
    "status": "pending"
  }, {
    "id": "5",
    "title": "风挡加温·············开 R",
    "status": "pending"
  }, {
    "id": "6",
    "title": "增压方式旋钮·············自动 R",
    "status": "pending"
  }, {
    "id": "7",
    "title": "飞行仪表·············航向__，高度表__ B",
    "status": "pending"
  }, {
    "id": "8",
    "title": "停留刹车·············刹上 L",
    "status": "pending"
  }, {
    "id": "9",
    "title": "发动机起动手柄·············切断 L",
    "status": "pending"
  }, {
    "id": "10",
    "title": "高度表指示·············检查记录 #B",
    "status": "pending"
  }, {
    "id": "11",
    "title": "飞机接收·············执行 C",
    "status": "pending"
  }]
};
v2[0] = v3;
v3 = {
  "id": "yuanshenqidong",
  "name": "开车前检查",
  "items": [{
    "id": "12",
    "title": "飞行文件·············齐全 C",
    "status": "pending"
  }, {
    "id": "13",
    "title": "驾驶舱门·············关闭/锁好 R",
    "status": "pending"
  }, {
    "id": "14",
    "title": "燃油·············__公斤，泵开 R",
    "status": "pending"
  }, {
    "id": "15",
    "title": "旅客通知牌·············开 R",
    "status": "pending"
  }, {
    "id": "16",
    "title": "侧窗·············锁好 B",
    "status": "pending"
  }, {
    "id": "17",
    "title": "MCP·············V1__，航向__，高度__ L",
    "status": "pending"
  }, {
    "id": "18",
    "title": "LNAV（如可用）·············预位 *L",
    "status": "pending"
  }, {
    "id": "19",
    "title": "起飞速度·············V1__，VR__，V2__ L",
    "status": "pending"
  }, {
    "id": "20",
    "title": "CDU数据············输入检查 B",
    "status": "pending"
  }, {
    "id": "21",
    "title": "方向舵和副翼配平·············灵活，回零 L",
    "status": "pending"
  }, {
    "id": "22",
    "title": "起飞简令·············完成 F",
    "status": "pending"
  }, {
    "id": "23",
    "title": "防撞灯·············开 R",
    "status": "pending"
  }]
};
v2[1] = v3;
v3 = {
  "id": "taxi check",
  "name": "滑行前检查",
  "items": [{
    "id": "19",
    "title": "发动机电源·············接通 R",
    "status": "pending"
  }, {
    "id": "20",
    "title": "探头加温·············接通 R",
    "status": "pending"
  }, {
    "id": "21",
    "title": "防冰·············__ R",
    "status": "pending"
  }, {
    "id": "22",
    "title": "隔离活门·············自动 R",
    "status": "pending"
  }, {
    "id": "23",
    "title": "发动机起动电门·············连续位 R",
    "status": "pending"
  }, {
    "id": "24",
    "title": "再现·············检查 R",
    "status": "pending"
  }, {
    "id": "25",
    "title": "自动刹车·············RTO R",
    "status": "pending"
  }, {
    "id": "26",
    "title": "发动机起动手柄·············慢车卡位 L",
    "status": "pending"
  }, {
    "id": "27",
    "title": "飞行操纵·············检查 L",
    "status": "pending"
  }, {
    "id": "28",
    "title": "地面设备·············撤除 L",
    "status": "pending"
  }]
};
v2[2] = v3;
v3 = {
  "id": "beforeTakeoff",
  "name": "起飞前检查",
  "items": [{
    "id": "29",
    "title": "起飞通知·············完成 F",
    "status": "pending"
  }, {
    "id": "30",
    "title": "起飞襟翼·············__，绿灯 F",
    "status": "pending"
  }, {
    "id": "31",
    "title": "安定面配平·············__单位 F",
    "status": "pending"
  }]
};
v2[3] = v3;
v3 = {
  "id": "afterTakeoff",
  "name": "起飞后检查",
  "items": [{
    "id": "32",
    "title": "发动机引气·············开 M",
    "status": "pending"
  }, {
    "id": "33",
    "title": "空调组件·············自动 M",
    "status": "pending"
  }, {
    "id": "34",
    "title": "起落架·············收上，中立（NG） M\n收上（MAX） M",
    "status": "pending"
  }, {
    "id": "35",
    "title": "襟翼·············收上，灯灭 M",
    "status": "pending"
  }, {
    "id": "36",
    "title": "高度表·············__ B",
    "status": "pending"
  }]
};
v2[4] = v3;
v2[5] = {
  "id": "flying",
  "name": "巡航",
  "items": [{
    "id": "37",
    "title": "高度表指示·············检查记录 #B",
    "status": "pending"
  }]
};
v3 = {
  "id": "Drop check",
  "name": "下降检查",
  "items": [{
    "id": "38",
    "title": "增压·············着陆高度__ M",
    "status": "pending"
  }, {
    "id": "39",
    "title": "再现·············检查 M",
    "status": "pending"
  }, {
    "id": "40",
    "title": "自动刹车·············__ M",
    "status": "pending"
  }, {
    "id": "41",
    "title": "着陆数据·············VREF__，最低高度__ B\n（Ⅱ类使用无线电高度基准）",
    "status": "pending"
  }, {
    "id": "42",
    "title": "进近简令·············完成 F",
    "status": "pending"
  }]
};
v2[6] = v3;
v2[7] = {
  "id": "Approach check",
  "name": "进近检查",
  "items": [{
    "id": "43",
    "title": "高度表·············__ B",
    "status": "pending"
  }, {
    "id": "44",
    "title": "增压（QFE运行）·············着陆高度0 M",
    "status": "pending"
  }]
};
v3 = {
  "id": "Landing check",
  "name": "着陆检查",
  "items": [{
    "id": "45",
    "title": "着陆通知·············完成 F",
    "status": "pending"
  }, {
    "id": "46",
    "title": "发动机起动电门·············联系位 F",
    "status": "pending"
  }, {
    "id": "47",
    "title": "减速板·············预位 F",
    "status": "pending"
  }, {
    "id": "48",
    "title": "起落架·············放下 F",
    "status": "pending"
  }, {
    "id": "49",
    "title": "襟翼·············__，绿灯 F",
    "status": "pending"
  }]
};
v2[8] = v3;
v3 = {
  "id": "OFF check",
  "name": "关车后检查",
  "items": [{
    "id": "50",
    "title": "燃油泵·············关 R",
    "status": "pending"
  }, {
    "id": "51",
    "title": "探头加温·············关 R",
    "status": "pending"
  }, {
    "id": "52",
    "title": "液压电动泵·············关 R",
    "status": "pending"
  }, {
    "id": "53",
    "title": "襟翼·············收上 R",
    "status": "pending"
  }, {
    "id": "54",
    "title": "停留刹车·············__ L",
    "status": "pending"
  }, {
    "id": "55",
    "title": "发动机起动手柄·············切断 L",
    "status": "pending"
  }, {
    "id": "56",
    "title": "气象雷达·············关 B",
    "status": "pending"
  }]
};
v2[9] = v3;
v2[10] = {
  "id": "Leave check",
  "name": "离机安全检查",
  "items": [{
    "id": "57",
    "title": "惯导（IRS）·············关 R",
    "status": "pending"
  }, {
    "id": "58",
    "title": "紧急出口·············关 R",
    "status": "pending"
  }, {
    "id": "59",
    "title": "风挡加温·············关 R",
    "status": "pending"
  }, {
    "id": "60",
    "title": "空调组件·············关 R",
    "status": "pending"
  }]
};
v1.categories = v2;
v0[1] = v1;
local_0_0 = v0;
class CheckListPage extends ViewPU {
  constructor(p0, p1, p2, p3, p4, p5) {
    let local_1_0 = this;
    if (p3 === undefined) {
      p3 = -1;
    }
    if (p4 === undefined) {
      p4 = undefined;
    }
    local_1_0 = super(p0, p2, p3, p5);
    if (typeof p4 === "function") {
      local_1_0.paramsGenerator_ = p4;
    }
    local_1_0.__checkListCategories = new ObservedPropertyObjectPU(local_0_0[0].categories, local_1_0, "checkListCategories");
    local_1_0.__expandedCategory = new ObservedPropertyObjectPU("preflight", local_1_0, "expandedCategory");
    local_1_0.__showResetDialog = new ObservedPropertySimplePU(false, local_1_0, "showResetDialog");
    local_1_0.__selectedImage = new ObservedPropertySimplePU("", local_1_0, "selectedImage");
    local_1_0.__showBackgroundOptions = new ObservedPropertySimplePU(false, local_1_0, "showBackgroundOptions");
    local_1_0.__backgroundOptionsVisible = new ObservedPropertySimplePU(false, local_1_0, "backgroundOptionsVisible");
    local_1_0.__showAircraftOptions = new ObservedPropertySimplePU(false, local_1_0, "showAircraftOptions");
    local_1_0.__aircraftOptionsVisible = new ObservedPropertySimplePU(false, local_1_0, "aircraftOptionsVisible");
    local_1_0.__isAircraftMenuShow = new ObservedPropertySimplePU(false, local_1_0, "isAircraftMenuShow");
    local_1_0.__currentAircraft = new ObservedPropertySimplePU("A320系列", local_1_0, "currentAircraft");
    local_1_0.__holdingHand = new ObservedPropertySimplePU(0, local_1_0, "holdingHand");
    local_1_0.__searchText = new ObservedPropertySimplePU("", local_1_0, "searchText");
    local_1_0.__isSearching = new ObservedPropertySimplePU(false, local_1_0, "isSearching");
    local_1_0.__isSkipButtonPositionedLeft = new ObservedPropertySimplePU(true, local_1_0, "isSkipButtonPositionedLeft");
    local_1_0.preferences = null;
    local_1_0.scrollerForScroll = new Scroller();
    local_1_0.oldHandStatus = motion.HoldingHandStatus.NOT_HELD;
    local_1_0.newHandStatus = motion.HoldingHandStatus.NOT_HELD;
    local_1_0.isDebouncing = true;
    local_1_0.__customMaterialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.EXQUISITE, local_1_0, "customMaterialLevel");
    local_1_0.holdingHandCallback = function (p0) {
      local_1_0.handleHandStatusChange(p0);
    };
    local_1_0.handleHandStatusChange = function (p0) {
      if (local_1_0.oldHandStatus == p0) {
        return;
      }
      if (p0 == motion.HoldingHandStatus.LEFT_HAND_HELD || p0 == motion.HoldingHandStatus.RIGHT_HAND_HELD) {
        local_1_0.newHandStatus = p0;
        if (!local_1_0.isDebouncing) {
          return;
        }
        local_1_0.isDebouncing = false;
        local_1_0.oldHandStatus = p0;
        local_1_0.processHandHeldChange(p0);
      }
      return;
    };
    local_1_0.processHandHeldChange = function (p0) {
      let local_2_0 = p0;
      setTimeout(function () {
        if (local_1_0.newHandStatus == local_1_0.oldHandStatus) {
          local_1_0.isDebouncing = true;
        } else {
          local_1_0.oldHandStatus = local_1_0.newHandStatus;
          local_1_0.processHandHeldChange(local_2_0);
        }
      }, 1500);
      local_1_0.isSkipButtonPositionedLeft = !local_1_0.isSkipButtonPositionedLeft;
      local_1_0.holdingHand = local_2_0.valueOf();
      console.info("握持手状态更新为: " + local_1_0.holdingHand);
    };
    local_1_0.setInitiallyProvidedValue(p1);
    local_1_0.finalizeConstruction();
    return local_1_0;
  }
  setInitiallyProvidedValue(p0) {
    if (p0.checkListCategories !== undefined) {
      this.checkListCategories = p0.checkListCategories;
    }
    if (p0.expandedCategory !== undefined) {
      this.expandedCategory = p0.expandedCategory;
    }
    if (p0.showResetDialog !== undefined) {
      this.showResetDialog = p0.showResetDialog;
    }
    if (p0.selectedImage !== undefined) {
      this.selectedImage = p0.selectedImage;
    }
    if (p0.showBackgroundOptions !== undefined) {
      this.showBackgroundOptions = p0.showBackgroundOptions;
    }
    if (p0.backgroundOptionsVisible !== undefined) {
      this.backgroundOptionsVisible = p0.backgroundOptionsVisible;
    }
    if (p0.showAircraftOptions !== undefined) {
      this.showAircraftOptions = p0.showAircraftOptions;
    }
    if (p0.aircraftOptionsVisible !== undefined) {
      this.aircraftOptionsVisible = p0.aircraftOptionsVisible;
    }
    if (p0.isAircraftMenuShow !== undefined) {
      this.isAircraftMenuShow = p0.isAircraftMenuShow;
    }
    if (p0.currentAircraft !== undefined) {
      this.currentAircraft = p0.currentAircraft;
    }
    if (p0.holdingHand !== undefined) {
      this.holdingHand = p0.holdingHand;
    }
    if (p0.searchText !== undefined) {
      this.searchText = p0.searchText;
    }
    if (p0.isSearching !== undefined) {
      this.isSearching = p0.isSearching;
    }
    if (p0.isSkipButtonPositionedLeft !== undefined) {
      this.isSkipButtonPositionedLeft = p0.isSkipButtonPositionedLeft;
    }
    if (p0.preferences !== undefined) {
      this.preferences = p0.preferences;
    }
    if (p0.scrollerForScroll !== undefined) {
      this.scrollerForScroll = p0.scrollerForScroll;
    }
    if (p0.oldHandStatus !== undefined) {
      this.oldHandStatus = p0.oldHandStatus;
    }
    if (p0.newHandStatus !== undefined) {
      this.newHandStatus = p0.newHandStatus;
    }
    if (p0.isDebouncing !== undefined) {
      this.isDebouncing = p0.isDebouncing;
    }
    if (p0.customMaterialLevel !== undefined) {
      this.customMaterialLevel = p0.customMaterialLevel;
    }
    if (p0.holdingHandCallback !== undefined) {
      this.holdingHandCallback = p0.holdingHandCallback;
    }
    if (p0.handleHandStatusChange !== undefined) {
      this.handleHandStatusChange = p0.handleHandStatusChange;
    }
    if (p0.processHandHeldChange !== undefined) {
      this.processHandHeldChange = p0.processHandHeldChange;
    }
  }
  updateStateVars(p0) {}
  purgeVariableDependenciesOnElmtId(p0) {
    this.__checkListCategories.purgeDependencyOnElmtId(p0);
    this.__expandedCategory.purgeDependencyOnElmtId(p0);
    this.__showResetDialog.purgeDependencyOnElmtId(p0);
    this.__selectedImage.purgeDependencyOnElmtId(p0);
    this.__showBackgroundOptions.purgeDependencyOnElmtId(p0);
    this.__backgroundOptionsVisible.purgeDependencyOnElmtId(p0);
    this.__showAircraftOptions.purgeDependencyOnElmtId(p0);
    this.__aircraftOptionsVisible.purgeDependencyOnElmtId(p0);
    this.__isAircraftMenuShow.purgeDependencyOnElmtId(p0);
    this.__currentAircraft.purgeDependencyOnElmtId(p0);
    this.__holdingHand.purgeDependencyOnElmtId(p0);
    this.__searchText.purgeDependencyOnElmtId(p0);
    this.__isSearching.purgeDependencyOnElmtId(p0);
    this.__isSkipButtonPositionedLeft.purgeDependencyOnElmtId(p0);
    this.__customMaterialLevel.purgeDependencyOnElmtId(p0);
  }
  aboutToBeDeleted() {
    this.__checkListCategories.aboutToBeDeleted();
    this.__expandedCategory.aboutToBeDeleted();
    this.__showResetDialog.aboutToBeDeleted();
    this.__selectedImage.aboutToBeDeleted();
    this.__showBackgroundOptions.aboutToBeDeleted();
    this.__backgroundOptionsVisible.aboutToBeDeleted();
    this.__showAircraftOptions.aboutToBeDeleted();
    this.__aircraftOptionsVisible.aboutToBeDeleted();
    this.__isAircraftMenuShow.aboutToBeDeleted();
    this.__currentAircraft.aboutToBeDeleted();
    this.__holdingHand.aboutToBeDeleted();
    this.__searchText.aboutToBeDeleted();
    this.__isSearching.aboutToBeDeleted();
    this.__isSkipButtonPositionedLeft.aboutToBeDeleted();
    this.__customMaterialLevel.aboutToBeDeleted();
    SubscriberManager.Get().delete(this.id__());
    this.aboutToBeDeletedInternal();
  }
  get checkListCategories() {
    return this.__checkListCategories.get();
  }
  set checkListCategories(p0) {
    this.__checkListCategories.set(p0);
  }
  get expandedCategory() {
    return this.__expandedCategory.get();
  }
  set expandedCategory(p0) {
    this.__expandedCategory.set(p0);
  }
  get showResetDialog() {
    return this.__showResetDialog.get();
  }
  set showResetDialog(p0) {
    this.__showResetDialog.set(p0);
  }
  get selectedImage() {
    return this.__selectedImage.get();
  }
  set selectedImage(p0) {
    this.__selectedImage.set(p0);
  }
  get showBackgroundOptions() {
    return this.__showBackgroundOptions.get();
  }
  set showBackgroundOptions(p0) {
    this.__showBackgroundOptions.set(p0);
  }
  get backgroundOptionsVisible() {
    return this.__backgroundOptionsVisible.get();
  }
  set backgroundOptionsVisible(p0) {
    this.__backgroundOptionsVisible.set(p0);
  }
  get showAircraftOptions() {
    return this.__showAircraftOptions.get();
  }
  set showAircraftOptions(p0) {
    this.__showAircraftOptions.set(p0);
  }
  get aircraftOptionsVisible() {
    return this.__aircraftOptionsVisible.get();
  }
  set aircraftOptionsVisible(p0) {
    this.__aircraftOptionsVisible.set(p0);
  }
  get isAircraftMenuShow() {
    return this.__isAircraftMenuShow.get();
  }
  set isAircraftMenuShow(p0) {
    this.__isAircraftMenuShow.set(p0);
  }
  get currentAircraft() {
    return this.__currentAircraft.get();
  }
  set currentAircraft(p0) {
    this.__currentAircraft.set(p0);
  }
  get holdingHand() {
    return this.__holdingHand.get();
  }
  set holdingHand(p0) {
    this.__holdingHand.set(p0);
  }
  get searchText() {
    return this.__searchText.get();
  }
  set searchText(p0) {
    this.__searchText.set(p0);
  }
  get isSearching() {
    return this.__isSearching.get();
  }
  set isSearching(p0) {
    this.__isSearching.set(p0);
  }
  get isSkipButtonPositionedLeft() {
    return this.__isSkipButtonPositionedLeft.get();
  }
  set isSkipButtonPositionedLeft(p0) {
    this.__isSkipButtonPositionedLeft.set(p0);
  }
  get customMaterialLevel() {
    return this.__customMaterialLevel.get();
  }
  set customMaterialLevel(p0) {
    this.__customMaterialLevel.set(p0);
  }
  static getEntryName() {
    return "CheckListPage";
  }
  aboutToAppear() {
    this.initPreferences();
    this.subscribeHoldingHand();
  }
  aboutToDisappear() {
    this.unsubscribeHoldingHand();
  }
  async initPreferences() {
    try {
      this.preferences = await dataPreferences.getPreferences(getContext(), "CheckList");
      this.loadBackgroundImage();
      this.loadAircraftPreference();
    } catch (catchAcc) {
      console.error("初始化存储失败:", catchAcc);
    }
    return undefined;
  }
  async loadAircraftPreference() {
    if (!this.preferences) {
      return undefined;
    }
    try {
      this.currentAircraft = await this.preferences.get("currentAircraft", "A320系列");
      this.updateChecklistForAircraft(this.currentAircraft);
    } catch (catchAcc) {
      console.error("加载机型设置失败:", catchAcc);
    }
    return undefined;
  }
  async saveAircraftPreference(p0) {
    if (!this.preferences) {
      return undefined;
    }
    try {
      await this.preferences.put("currentAircraft", p0);
      await this.preferences.flush();
      this.currentAircraft = p0;
    } catch (catchAcc) {
      console.error("保存机型设置失败:", catchAcc);
    }
    return undefined;
  }
  updateChecklistForAircraft(p0) {
    let acc;
    let local_1_0 = p0;
    acc = local_0_0.find(function (p0) {
      return p0.name === local_1_0;
    });
    if (acc) {
      this.checkListCategories = acc.categories;
    }
  }
  async loadBackgroundImage() {
    let v0;
    if (!this.preferences) {
      return undefined;
    }
    try {
      v0 = await this.preferences.get("backgroundImage", "");
      if (v0) {
        this.selectedImage = v0;
      }
    } catch (catchAcc) {
      console.error("加载背景图片失败:", catchAcc);
    }
    return undefined;
  }
  async saveBackgroundImage(p0) {
    if (!this.preferences) {
      return undefined;
    }
    try {
      await this.preferences.put("backgroundImage", p0);
      await this.preferences.flush();
      this.selectedImage = p0;
    } catch (catchAcc) {
      console.error("保存背景图片失败:", catchAcc);
    }
    return undefined;
  }
  async resetBackgroundImage() {
    if (!this.preferences) {
      return undefined;
    }
    try {
      await this.preferences.delete("backgroundImage");
      this.selectedImage = "";
    } catch (catchAcc) {
      console.error("重置背景图片失败:", catchAcc);
    }
    return undefined;
  }
  showBackgroundOptionsDialog() {
    let local_1_0 = this;
    local_1_0.showBackgroundOptions = true;
    setTimeout(function () {
      local_1_0.backgroundOptionsVisible = true;
    }, 10);
  }
  hideBackgroundOptionsDialog() {
    let local_1_0 = this;
    local_1_0.backgroundOptionsVisible = false;
    setTimeout(function () {
      local_1_0.showBackgroundOptions = false;
    }, 300);
  }
  showAircraftOptionsDialog() {
    let local_1_0 = this;
    local_1_0.showAircraftOptions = true;
    setTimeout(function () {
      local_1_0.aircraftOptionsVisible = true;
    }, 10);
  }
  hideAircraftOptionsDialog() {
    let local_1_0 = this;
    local_1_0.aircraftOptionsVisible = false;
    setTimeout(function () {
      local_1_0.showAircraftOptions = false;
    }, 300);
  }
  selectAircraft(p0) {
    this.updateChecklistForAircraft(p0);
    this.saveAircraftPreference(p0);
    this.hideAircraftOptionsDialog();
  }
  subscribeHoldingHand() {
    try {
      motion.on("holdingHandChanged", this.holdingHandCallback);
      console.info("订阅握持手感知成功");
    } catch (catchAcc) {
      console.error("订阅握持手感知失败，错误码: " + catchAcc.code);
    }
  }
  unsubscribeHoldingHand() {
    try {
      motion.off("holdingHandChanged");
      console.info("取消订阅握持手感知成功");
    } catch (catchAcc) {
      console.error("取消订阅握持手感知失败，错误码: " + catchAcc.code);
    }
  }
  filterChecklistItems() {
    let v1, v2, acc;
    let local_1_0 = this;
    if (!local_1_0.searchText.trim()) {
      return local_1_0.checkListCategories;
    }
    v1 = [];
    for (v2 = 0; v2 < local_1_0.checkListCategories.length; v2 += 1) {
      acc = local_1_0.checkListCategories[v2].items.filter(function (p0) {
        return p0.title.toLowerCase().includes(local_1_0.searchText.toLowerCase());
      });
      if (acc.length > 0) {
        v1.push({
          "id": local_1_0.checkListCategories[v2].id,
          "name": local_1_0.checkListCategories[v2].name,
          "items": acc
        });
      }
    }
    return v1;
  }
  initialRender() {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Stack.create();
      Stack.width("100%");
      Stack.height("100%");
    }, Stack);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.selectedImage) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Image.create(local_1_0.selectedImage);
            Image.objectFit(ImageFit.Cover);
            Image.width("100%");
            Image.height("100%");
            Image.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
          }, Image);
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Rect.create();
            Rect.fill("#0a0a0a");
            Rect.width("100%");
            Rect.height("100%");
            Rect.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
          }, Rect);
        });
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v2 /*HdsNavigationTitleMode*/, v3, v4, v5 /*hdsMaterial*/;
      HdsNavigation.create(new NavPathStack(), {
        "moduleName": "entry",
        "pagePath": "entry/src/main/ets/pages/CheckListPage",
        "isUserCreateStack": false
      });
      HdsNavigation.mode(NavigationMode.Stack);
      v2 = {
        "content": null,
        "style": null,
        "avoidLayoutSafeArea": false,
        "enableComponentSafeArea": false
      };
      v3 = {
        "title": {
          "mainTitle": "飞行检查单 - " + local_1_0.currentAircraft
        },
        "menu": null
      };
      v4 = {
        "value": null
      };
      v5 = [];
      v5[0] = {
        "content": {
          "label": "机型",
          "icon": {
            "id": 125831531,
            "type": 40000,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "action": function () {
            local_1_0.showAircraftOptionsDialog();
          }
        }
      };
      v5[1] = {
        "content": {
          "label": "背景",
          "icon": {
            "id": 125832476,
            "type": 40000,
            "params": [],
            "bundleName": "com.example.ldpflyefb",
            "moduleName": "entry"
          },
          "action": function () {
            local_1_0.showBackgroundOptionsDialog();
          }
        }
      };
      v4.value = v5;
      v3.menu = v4;
      v2.content = v3;
      v2.style = {
        "scrollEffectOpts": {
          "enableScrollEffect": false,
          "scrollEffectType": ScrollEffectType.GRADIENT_BLUR
        },
        "systemMaterialEffect": {
          "materialType": hdsMaterial.MaterialType.ADAPTIVE,
          "materialLevel": local_1_0.customMaterialLevel
        }
      };
      HdsNavigation.titleBar(v2);
      HdsNavigation.bindToScrollable([local_1_0.scrollerForScroll]);
      HdsNavigation.hideBackButton(false);
      HdsNavigation.titleMode(HdsNavigationTitleMode.MINI);
      HdsNavigation.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP, LayoutSafeAreaEdge.BOTTOM]);
    }, HdsNavigation);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Scroll.create(local_1_0.scrollerForScroll);
      Scroll.clipContent(ContentClipMode.SAFE_AREA);
      Scroll.height("100%");
      Scroll.width("100%");
    }, Scroll);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "top": 10
      });
    }, Column);
    local_1_0.SearchBar.bind(local_1_0)();
    local_1_0.CheckListContent.bind(local_1_0)();
    local_1_0.ResetButton.bind(local_1_0)();
    local_1_0.BackgroundButton.bind(local_1_0)();
    local_1_0.ResetDialog.bind(local_1_0)();
    Column.pop();
    Scroll.pop();
    HdsNavigation.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.showBackgroundOptions) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.BackgroundOptions.bind(local_1_0)();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.showAircraftOptions) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.AircraftOptions.bind(local_1_0)();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Stack.pop();
  }
  SearchBar(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Row.create();
      Row.width("100%");
      Row.padding({
        "left": 15,
        "right": 15,
        "top": 10,
        "bottom": 10
      });
      Row.margin({
        "top": 100
      });
    }, Row);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      TextInput.create({
        "placeholder": "搜索检查项...",
        "text": local_1_0.searchText
      });
      TextInput.placeholderFont({
        "size": 14,
        "weight": FontWeight.Normal
      });
      TextInput.fontColor(Color.White);
      TextInput.backgroundColor("#2a2a2a99");
      TextInput.borderRadius(8);
      TextInput.backdropBlur(10);
      TextInput.layoutWeight(1);
      TextInput.height(40);
      TextInput.padding({
        "left": 15,
        "right": 15
      });
      TextInput.onChange(function (p0) {
        local_1_0.searchText = p0;
        local_1_0.isSearching = p0.length > 0;
      });
      TextInput.onSubmit(function () {
        let v0, v1;
        if (local_1_0.searchText.trim()) {
          v0 = 0;
          v1 = local_1_0.filterChecklistItems();
          if (v1.length > 0) {
            local_1_0.expandedCategory = v1[v0].id;
          }
        }
      });
    }, TextInput);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.searchText || local_1_0.isSearching) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("清除");
            Button.fontSize(14);
            Button.fontColor(Color.White);
            Button.backgroundColor("#ff4d4d");
            Button.borderRadius(8);
            Button.backdropBlur(10);
            Button.width(60);
            Button.height(40);
            Button.margin({
              "left": 10
            });
            Button.onClick(function () {
              local_1_0.searchText = "";
              local_1_0.isSearching = false;
            });
          }, Button);
          Button.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    Row.pop();
  }
  CheckListContent(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.padding({
        "left": 15,
        "right": 15,
        "top": 10
      });
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      let v0;
      ForEach.create();
      v0 = function (p0, p1) {
        local_1_0.CategoryItem.bind(local_1_0)(p0);
      };
      local_1_0.forEachUpdateFunction(p0, local_1_0.filterChecklistItems(), v0, undefined, true, false);
    }, ForEach);
    ForEach.pop();
    Column.pop();
  }
  CategoryItem(p0, p1) {
    let local_1_1 = this;
    let local_1_0 = p0;
    local_1_1.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 200,
        "curve": Curve.Ease
      });
      Column.width("100%");
      Column.margin({
        "bottom": 10
      });
      globalThis.Context.animation(null);
    }, Column);
    local_1_1.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.name === "起动前" && local_1_1.currentAircraft === "A320系列") {
        local_1_1.ifElseBranchUpdateFunction(0, function () {
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.width("100%");
            Row.height(30);
            Row.backgroundColor("#ff9900");
            Row.borderRadius(4);
            Row.margin({
              "bottom": 10
            });
            Row.alignItems(VerticalAlign.Center);
          }, Row);
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Text.create("#为RVSM项目；【】为RNP项目；\n(B)为 PF/PM双方证实项目;");
            Text.fontSize(12);
            Text.fontColor("#ffffff");
            Text.textAlign(TextAlign.Center);
            Text.layoutWeight(1);
          }, Text);
          Text.pop();
          Row.pop();
        });
      } else {
        local_1_1.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_1_1.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.name === "飞行前检查" && local_1_1.currentAircraft === "B737NG系列") {
        local_1_1.ifElseBranchUpdateFunction(0, function () {
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.width("100%");
            Row.height(40);
            Row.backgroundColor("#ff9900");
            Row.borderRadius(4);
            Row.margin({
              "bottom": 10
            });
            Row.alignItems(VerticalAlign.Center);
          }, Row);
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Text.create("#RVSM项目 *RNP项目 A所有飞行机组 B在座机组 \nL左座 R右座 F操纵驾驶员 M监控驾驶员 C机长");
            Text.fontSize(12);
            Text.fontColor("#ffffff");
            Text.textAlign(TextAlign.Center);
            Text.layoutWeight(1);
          }, Text);
          Text.pop();
          Row.pop();
        });
      } else {
        local_1_1.ifElseBranchUpdateFunction(1, function () {});
      }
    }, If);
    If.pop();
    local_1_1.observeComponentCreation2(function (p0, p1) {
      Row.create();
      globalThis.Context.animation({
        "duration": 100,
        "curve": Curve.Sharp
      });
      Row.width("100%");
      Row.height(50);
      Row.padding({
        "left": 15,
        "right": 15
      });
      Row.backgroundColor("#1e1e1e99");
      Row.borderRadius(8);
      Row.alignItems(VerticalAlign.Center);
      Row.onClick(function () {
        Context.animateTo({
          "duration": 300,
          "curve": Curve.EaseInOut
        }, function () {
          local_1_1.expandedCategory = local_1_1.expandedCategory === local_1_0.id ? null : local_1_0.id;
        });
      });
      Row.scale({
        "x": 1,
        "y": 1
      });
      globalThis.Context.animation(null);
      Row.onTouch(function (p0) {
        if (p0.type === TouchType.Down) {
          Context.animateTo({
            "duration": 100,
            "curve": Curve.Sharp
          }, function () {});
        } else if (p0.type === TouchType.Up) {
          Context.animateTo({
            "duration": 100,
            "curve": Curve.Sharp
          }, function () {});
        }
      });
    }, Row);
    local_1_1.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_0.name);
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#ffffff");
      Text.layoutWeight(1);
    }, Text);
    Text.pop();
    local_1_1.observeComponentCreation2(function (p0, p1) {
      Text.create(local_1_1.expandedCategory === local_1_0.id ? "󰅀" : "󰅃");
      globalThis.Context.animation({
        "duration": 300,
        "curve": Curve.EaseInOut
      });
      Text.fontSize(20);
      Text.fontColor("#cccccc");
      Text.rotate({
        "angle": local_1_1.expandedCategory === local_1_0.id ? 180 : 0
      });
      globalThis.Context.animation(null);
    }, Text);
    Text.pop();
    Row.pop();
    local_1_1.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_1.expandedCategory === local_1_0.id) {
        local_1_1.ifElseBranchUpdateFunction(0, function () {
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Column.create();
            globalThis.Context.animation(null);
            Column.clip(true);
            Column.opacity(1);
          }, Column);
          local_1_1.observeComponentCreation2(function (p0, p1) {
            ForEach.create();
            local_1_1.forEachUpdateFunction(p0, local_1_0.items, function (p0, p1) {
              local_1_1.CheckListItem.bind(local_1_1)(p0, p1);
            }, function (p0) {
              return p0.id;
            }, true, false);
          }, ForEach);
          ForEach.pop();
          Column.pop();
        });
      } else {
        local_1_1.ifElseBranchUpdateFunction(1, function () {
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Column.create();
            globalThis.Context.animation({
              "duration": 300,
              "curve": Curve.EaseInOut
            });
            Column.height(0);
            Column.opacity(0);
            globalThis.Context.animation(null);
          }, Column);
          Column.pop();
        });
      }
    }, If);
    If.pop();
    Column.pop();
  }
  CheckListItem(p0, p1, p2) {
    let local_1_1 = this;
    let local_1_0 = p0;
    local_1_1.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.isReminder === true) {
        local_1_1.ifElseBranchUpdateFunction(0, function () {
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Row.create();
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.Ease
            });
            Row.width("100%");
            Row.padding({
              "left": 10,
              "right": 10,
              "top": 5,
              "bottom": 5
            });
            Row.backgroundColor("#ffcc00");
            Row.borderRadius(4);
            Row.margin({
              "top": 5,
              "bottom": 5
            });
            globalThis.Context.animation(null);
          }, Row);
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_0.title);
            Text.fontSize(14);
            Text.fontColor("#000000");
            Text.fontWeight(FontWeight.Bold);
            Text.layoutWeight(1);
            Text.textAlign(TextAlign.Center);
          }, Text);
          Text.pop();
          Row.pop();
        });
      } else {
        local_1_1.ifElseBranchUpdateFunction(1, function () {
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Row.create();
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.Ease
            });
            Row.width("100%");
            Row.borderRadius(8);
            Row.margin({
              "top": 5
            });
            Row.scale({
              "x": 1,
              "y": 1
            });
            globalThis.Context.animation(null);
            Row.onTouch(function (p0) {
              if (p0.type === TouchType.Down) {
                Context.animateTo({
                  "duration": 100,
                  "curve": Curve.Sharp
                }, function () {});
              } else if (p0.type === TouchType.Up) {
                Context.animateTo({
                  "duration": 100,
                  "curve": Curve.Sharp
                }, function () {});
              }
            });
            Row.onClick(function () {
              if (local_1_0.status !== "notRequired") {
                Context.animateTo({
                  "duration": 200,
                  "curve": Curve.Ease
                }, function () {
                  local_1_1.updateItemStatus(local_1_0.id, local_1_0.status === "completed" ? "pending" : "completed");
                });
              }
            });
          }, Row);
          local_1_1.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (local_1_0.title.includes("[SKIP]") && local_1_1.isSkipButtonPositionedLeft) {
              local_1_1.ifElseBranchUpdateFunction(0, function () {
                local_1_1.observeComponentCreation2(function (p0, p1) {
                  Button.createWithLabel(local_1_0.status === "notRequired" ? "已跳过" : "SKIP");
                  globalThis.Context.animation({
                    "duration": 150,
                    "curve": Curve.FastOutSlowIn
                  });
                  Button.fontSize(12);
                  Button.fontColor(local_1_0.status === "notRequired" ? "#888888" : "#ff9900");
                  Button.backgroundColor(local_1_0.status === "notRequired" ? "#444444" : "#00000000");
                  Button.border({
                    "width": 1,
                    "color": local_1_0.status === "notRequired" ? "#555555" : "#ff9900"
                  });
                  Button.borderRadius(4);
                  Button.width(60);
                  Button.height(30);
                  Button.onClick(function () {
                    Context.animateTo({
                      "duration": 200,
                      "curve": Curve.Ease
                    }, function () {
                      local_1_1.updateItemStatus(local_1_0.id, local_1_0.status === "notRequired" ? "pending" : "notRequired");
                    });
                  });
                  Button.scale({
                    "x": 1,
                    "y": 1
                  });
                  globalThis.Context.animation(null);
                  Button.onTouch(function (p0) {
                    if (p0.type === TouchType.Down) {
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.Sharp
                      }, function () {});
                    } else if (p0.type === TouchType.Up) {
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.Sharp
                      }, function () {});
                    }
                  });
                  Button.margin({
                    "right": 10
                  });
                }, Button);
                Button.pop();
              });
            } else {
              local_1_1.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.layoutWeight(1);
            Row.padding({
              "left": 15,
              "right": 15,
              "top": 12,
              "bottom": 12
            });
            Row.backgroundColor("#2a2a2a99");
            Row.borderRadius(4);
            Row.backdropBlur(10);
          }, Row);
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Checkbox.create({
              "name": local_1_0.id,
              "group": "checklist"
            });
            globalThis.Context.animation({
              "duration": 100,
              "curve": Curve.Sharp
            });
            Checkbox.select(local_1_0.status === "completed");
            Checkbox.onChange(function (p0) {
              let local_2_0 = p0;
              Context.animateTo({
                "duration": 200,
                "curve": Curve.Ease
              }, function () {
                local_1_1.updateItemStatus(local_1_0.id, local_2_0 ? "completed" : "pending");
              });
            });
            Checkbox.width(20);
            Checkbox.height(20);
            Checkbox.borderColor("#00ff99");
            Checkbox.selectedColor("#00ff99");
            Checkbox.scale({
              "x": 1,
              "y": 1
            });
            globalThis.Context.animation(null);
            Checkbox.onTouch(function (p0) {
              if (p0.type === TouchType.Down) {
                Context.animateTo({
                  "duration": 100,
                  "curve": Curve.Sharp
                }, function () {});
              } else if (p0.type === TouchType.Up) {
                Context.animateTo({
                  "duration": 100,
                  "curve": Curve.Sharp
                }, function () {});
              }
            });
          }, Checkbox);
          Checkbox.pop();
          local_1_1.observeComponentCreation2(function (p0, p1) {
            Text.create(local_1_1.getDisplayTitle(local_1_0.title));
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.Ease
            });
            Text.fontSize(16);
            Text.fontColor(local_1_0.status === "completed" ? "#888888" : local_1_0.status === "notRequired" ? "#ff9900" : "#ffffff");
            Text.layoutWeight(1);
            Text.decoration({
              "type": local_1_0.status === "completed" ? TextDecorationType.LineThrough : local_1_0.status === "notRequired" ? TextDecorationType.LineThrough : TextDecorationType.None
            });
            globalThis.Context.animation(null);
          }, Text);
          Text.pop();
          Row.pop();
          local_1_1.observeComponentCreation2(function (p0, p1) {
            If.create();
            if (!local_1_0.title.includes("[SKIP]")) {
              local_1_1.ifElseBranchUpdateFunction(1, function () {});
            } else if (!local_1_1.isSkipButtonPositionedLeft) {
              local_1_1.ifElseBranchUpdateFunction(0, function () {
                local_1_1.observeComponentCreation2(function (p0, p1) {
                  Button.createWithLabel(local_1_0.status === "notRequired" ? "已跳过" : "SKIP");
                  globalThis.Context.animation({
                    "duration": 150,
                    "curve": Curve.FastOutSlowIn
                  });
                  Button.fontSize(12);
                  Button.fontColor(local_1_0.status === "notRequired" ? "#888888" : "#ff9900");
                  Button.backgroundColor(local_1_0.status === "notRequired" ? "#444444" : "#00000000");
                  Button.border({
                    "width": 1,
                    "color": local_1_0.status === "notRequired" ? "#555555" : "#ff9900"
                  });
                  Button.borderRadius(4);
                  Button.width(60);
                  Button.height(30);
                  Button.onClick(function () {
                    Context.animateTo({
                      "duration": 200,
                      "curve": Curve.Ease
                    }, function () {
                      local_1_1.updateItemStatus(local_1_0.id, local_1_0.status === "notRequired" ? "pending" : "notRequired");
                    });
                  });
                  Button.scale({
                    "x": 1,
                    "y": 1
                  });
                  globalThis.Context.animation(null);
                  Button.onTouch(function (p0) {
                    if (p0.type === TouchType.Down) {
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.Sharp
                      }, function () {});
                    } else if (p0.type === TouchType.Up) {
                      Context.animateTo({
                        "duration": 100,
                        "curve": Curve.Sharp
                      }, function () {});
                    }
                  });
                  Button.margin({
                    "left": 10
                  });
                }, Button);
                Button.pop();
              });
            } else {
              local_1_1.ifElseBranchUpdateFunction(1, function () {});
            }
          }, If);
          If.pop();
          Row.pop();
        });
      }
    }, If);
    If.pop();
  }
  getDisplayTitle(p0) {
    return p0.includes("[SKIP]") ? p0.replace("[SKIP]", "").trim() : p0;
  }
  ResetButton(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("重置所有检查项");
      Button.fontSize(16);
      Button.fontColor("#ff4d4d");
      Button.backgroundColor("#00000000");
      Button.border({
        "width": 1,
        "color": "#ff4d4d"
      });
      Button.borderRadius(8);
      Button.width("90%");
      Button.height(45);
      Button.margin({
        "bottom": 10
      });
      Button.onClick(function () {
        local_1_0.showResetDialog = true;
      });
    }, Button);
    Button.pop();
  }
  BackgroundButton(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("背景设置");
      Button.fontSize(14);
      Button.fontColor(Color.White);
      Button.backgroundColor("#33333399");
      Button.borderRadius(8);
      Button.backdropBlur(10);
      Button.width("90%");
      Button.height(36);
      Button.margin({
        "bottom": 20
      });
      Button.onClick(function () {
        local_1_0.showBackgroundOptionsDialog();
      });
    }, Button);
    Button.pop();
  }
  BackgroundOptions(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 300,
        "curve": Curve.EaseInOut
      });
      Column.width("100%");
      Column.height("100%");
      Column.backgroundColor("#00000099");
      Column.opacity(local_1_0.backgroundOptionsVisible ? 1 : 0);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Blank.create();
      Blank.onClick(function () {
        local_1_0.hideBackgroundOptionsDialog();
      });
      Blank.backgroundColor("#00000000");
    }, Blank);
    Blank.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 300,
        "curve": Curve.EaseOut
      });
      Column.width("90%");
      Column.padding(20);
      Column.backgroundColor("#1e1e1e");
      Column.borderRadius(15);
      Column.backdropBlur(10);
      Column.border({
        "width": 1,
        "color": "#333333",
        "style": BorderStyle.Solid
      });
      Column.scale({
        "x": local_1_0.backgroundOptionsVisible ? 1 : 0.8,
        "y": local_1_0.backgroundOptionsVisible ? 1 : 0.8
      });
      Column.opacity(local_1_0.backgroundOptionsVisible ? 1 : 0);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("背景设置");
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor("#ffffff");
      Text.margin({
        "bottom": 20
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("选择背景图片");
      Button.onClick(function () {
        local_1_0.selectImageFromGallery();
        local_1_0.hideBackgroundOptionsDialog();
      });
      Button.fontSize(16);
      Button.fontColor(Color.White);
      Button.backgroundColor("#007AFF");
      Button.borderRadius(10);
      Button.backdropBlur(10);
      Button.width("80%");
      Button.height(45);
      Button.margin({
        "bottom": 15
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("重置背景");
      Button.onClick(function () {
        local_1_0.resetBackgroundImage();
        local_1_0.hideBackgroundOptionsDialog();
      });
      Button.fontSize(16);
      Button.fontColor(Color.White);
      Button.backgroundColor("#ff3333");
      Button.borderRadius(10);
      Button.backdropBlur(10);
      Button.width("80%");
      Button.height(45);
      Button.margin({
        "bottom": 15
      });
    }, Button);
    Button.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("取消");
      Button.onClick(function () {
        local_1_0.hideBackgroundOptionsDialog();
      });
      Button.fontSize(16);
      Button.fontColor(Color.White);
      Button.backgroundColor("#333333");
      Button.borderRadius(10);
      Button.backdropBlur(10);
      Button.width("80%");
      Button.height(45);
    }, Button);
    Button.pop();
    Column.pop();
    Column.pop();
    Column.pop();
  }
  AircraftOptions(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 300,
        "curve": Curve.EaseInOut
      });
      Column.width("100%");
      Column.height("100%");
      Column.backgroundColor("#00000099");
      Column.opacity(local_1_0.aircraftOptionsVisible ? 1 : 0);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Blank.create();
      Blank.onClick(function () {
        local_1_0.hideAircraftOptionsDialog();
      });
      Blank.backgroundColor("#00000000");
    }, Blank);
    Blank.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      Column.width("100%");
      Column.height("100%");
      Column.justifyContent(FlexAlign.Center);
      Column.alignItems(HorizontalAlign.Center);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Column.create();
      globalThis.Context.animation({
        "duration": 300,
        "curve": Curve.EaseOut
      });
      Column.width("90%");
      Column.padding(20);
      Column.backgroundColor("#1e1e1e");
      Column.borderRadius(15);
      Column.backdropBlur(10);
      Column.border({
        "width": 1,
        "color": "#333333",
        "style": BorderStyle.Solid
      });
      Column.scale({
        "x": local_1_0.aircraftOptionsVisible ? 1 : 0.8,
        "y": local_1_0.aircraftOptionsVisible ? 1 : 0.8
      });
      Column.opacity(local_1_0.aircraftOptionsVisible ? 1 : 0);
      globalThis.Context.animation(null);
    }, Column);
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Text.create("选择机型");
      Text.fontSize(18);
      Text.fontWeight(FontWeight.Bold);
      Text.fontColor(Color.White);
      Text.margin({
        "bottom": 20
      });
    }, Text);
    Text.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      ForEach.create();
      local_1_0.forEachUpdateFunction(p0, local_0_0, function (p0) {
        let local_2_0 = p0;
        local_1_0.observeComponentCreation2(function (p0, p1) {
          Button.createWithLabel(local_2_0.name);
          Button.onClick(function () {
            local_1_0.selectAircraft(local_2_0.name);
          });
          Button.fontSize(16);
          Button.fontColor(Color.White);
          Button.backgroundColor(local_1_0.currentAircraft === local_2_0.name ? "#007AFF" : "#333333");
          Button.borderRadius(10);
          Button.backdropBlur(10);
          Button.width("80%");
          Button.height(45);
          Button.margin({
            "bottom": 15
          });
        }, Button);
        Button.pop();
      });
    }, ForEach);
    ForEach.pop();
    local_1_0.observeComponentCreation2(function (p0, p1) {
      Button.createWithLabel("取消");
      Button.onClick(function () {
        local_1_0.hideAircraftOptionsDialog();
      });
      Button.fontSize(16);
      Button.fontColor(Color.White);
      Button.backgroundColor("#333333");
      Button.borderRadius(10);
      Button.backdropBlur(10);
      Button.width("80%");
      Button.height(45);
      Button.margin({
        "top": 10
      });
    }, Button);
    Button.pop();
    Column.pop();
    Column.pop();
    Column.pop();
  }
  ResetDialog(p0) {
    let local_1_0 = this;
    local_1_0.observeComponentCreation2(function (p0, p1) {
      If.create();
      if (local_1_0.showResetDialog) {
        local_1_0.ifElseBranchUpdateFunction(0, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.EaseInOut
            });
            Column.width("100%");
            Column.height("100%");
            Column.backgroundColor("#00000099");
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.position({
              "x": 0,
              "y": 0
            });
            Column.opacity(1);
            globalThis.Context.animation(null);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            Column.width("80%");
            Column.padding(20);
            Column.backgroundColor("#1e1e1e99");
            Column.borderRadius(12);
            Column.backdropBlur(10);
          }, Column);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("确认重置");
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor("#ffffff");
            Text.margin({
              "bottom": 10
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Text.create("您确定要重置所有检查项吗？此操作无法撤销。");
            Text.fontSize(14);
            Text.fontColor("#cccccc");
            Text.textAlign(TextAlign.Center);
            Text.margin({
              "bottom": 20
            });
          }, Text);
          Text.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Row.create();
            Row.width("100%");
          }, Row);
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("取消");
            Button.fontSize(16);
            Button.fontColor(Color.White);
            Button.backgroundColor("#333333");
            Button.borderRadius(8);
            Button.backdropBlur(10);
            Button.layoutWeight(1);
            Button.height(40);
            Button.margin({
              "right": 10
            });
            Button.onClick(function () {
              local_1_0.showResetDialog = false;
            });
          }, Button);
          Button.pop();
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Button.createWithLabel("确认");
            Button.fontSize(16);
            Button.fontColor(Color.White);
            Button.backgroundColor("#ff4d4d");
            Button.borderRadius(8);
            Button.backdropBlur(10);
            Button.layoutWeight(1);
            Button.height(40);
            Button.onClick(function () {
              Context.animateTo({
                "duration": 200,
                "curve": Curve.Ease
              }, function () {
                local_1_0.resetAllItems();
                local_1_0.showResetDialog = false;
              });
            });
          }, Button);
          Button.pop();
          Row.pop();
          Column.pop();
          Column.pop();
        });
      } else {
        local_1_0.ifElseBranchUpdateFunction(1, function () {
          local_1_0.observeComponentCreation2(function (p0, p1) {
            Column.create();
            globalThis.Context.animation({
              "duration": 200,
              "curve": Curve.EaseInOut
            });
            Column.opacity(0);
            globalThis.Context.animation(null);
          }, Column);
          Column.pop();
        });
      }
    }, If);
    If.pop();
  }
  selectImageFromGallery() {
    let v1 /*photoAccessHelper*/, acc;
    let local_1_0 = this;
    try {
      v1 = new photoAccessHelper.PhotoSelectOptions();
      v1.MIMEType = photoAccessHelper.PhotoViewMIMETypes.IMAGE_TYPE;
      v1.maxSelectNumber = 1;
      v1 = new photoAccessHelper.PhotoViewPicker().select(v1);
      acc = v1.then(function (p0) {
        let v0;
        if (p0.photoUris && (v0 = 0, p0.photoUris.length > 0)) {
          v0 = p0.photoUris[v0];
          local_1_0.saveBackgroundImage(v0);
          v0 = "成功选择背景图片: " + v0 + "";
          console.info(v0);
        }
      });
      acc.catch(function (p0) {
        console.error("选择图片失败: " + p0.code + ", " + p0.message + "");
      });
    } catch (catchAcc) {
      console.error("选择图片出错: " + catchAcc.code + ", " + catchAcc.message + "");
    }
  }
  updateItemStatus(p0, p1) {
    let v2, v4, v5, v6;
    let v1 = false;
    for (v2 = 0; v2 < this.checkListCategories.length; v2 += 1) {
      for (v4 = 0; v4 < this.checkListCategories[v2].items.length; v4 += 1) {
        if (this.checkListCategories[v2].items[v4].id === p0 && this.checkListCategories[v2].items[v4].status !== p1) {
          v1 = true;
          break;
        }
      }
      if (v1) {
        break;
      }
    }
    if (!v1) {
      return;
    }
    v1 = [];
    for (v2 = 0; v2 < this.checkListCategories.length; v2 += 1) {
      v4 = [];
      v5 = false;
      for (v6 = 0; v6 < this.checkListCategories[v2].items.length; v6 += 1) {
        if (this.checkListCategories[v2].items[v6].isReminder === true) {
          v4.push(this.checkListCategories[v2].items[v6]);
        } else if (this.checkListCategories[v2].items[v6].id !== p0) {
          v4.push(this.checkListCategories[v2].items[v6]);
        } else if (this.checkListCategories[v2].items[v6].status === p1) {
          v4.push(this.checkListCategories[v2].items[v6]);
        } else {
          v4.push({
            "id": this.checkListCategories[v2].items[v6].id,
            "title": this.checkListCategories[v2].items[v6].title,
            "status": p1
          });
          v5 = true;
        }
      }
      if (v5) {
        v1.push({
          "id": this.checkListCategories[v2].id,
          "name": this.checkListCategories[v2].name,
          "items": v4
        });
      } else {
        v1.push(this.checkListCategories[v2]);
      }
    }
    this.checkListCategories = v1;
    return;
  }
  resetAllItems() {
    let v2, v4, v5, v6;
    let v1 = false;
    for (v2 = 0; v2 < this.checkListCategories.length; v2 += 1) {
      for (v4 = 0; v4 < this.checkListCategories[v2].items.length; v4 += 1) {
        if (this.checkListCategories[v2].items[v4].isReminder !== true && this.checkListCategories[v2].items[v4].status !== "pending") {
          v1 = true;
          break;
        }
      }
      if (v1) {
        break;
      }
    }
    if (!v1) {
      return;
    }
    v1 = [];
    for (v2 = 0; v2 < this.checkListCategories.length; v2 += 1) {
      v4 = [];
      v5 = false;
      for (v6 = 0; v6 < this.checkListCategories[v2].items.length; v6 += 1) {
        if (this.checkListCategories[v2].items[v6].isReminder === true) {
          v4.push(this.checkListCategories[v2].items[v6]);
        } else if (this.checkListCategories[v2].items[v6].status === "pending") {
          v4.push(this.checkListCategories[v2].items[v6]);
        } else {
          v4.push({
            "id": this.checkListCategories[v2].items[v6].id,
            "title": this.checkListCategories[v2].items[v6].title,
            "status": "pending"
          });
          v5 = true;
        }
      }
      if (v5) {
        v1.push({
          "id": this.checkListCategories[v2].id,
          "name": this.checkListCategories[v2].name,
          "items": v4
        });
      } else {
        v1.push(this.checkListCategories[v2]);
      }
    }
    this.checkListCategories = v1;
    return;
  }
  rerender() {
    this.updateDirtyElements();
  }
  __resetStateVarsOnReuse__Internal(p0) {}
}
registerNamedRoute(function () {
  return new CheckListPage(undefined, {});
}, "", {
  "bundleName": "com.example.ldpflyefb",
  "moduleName": "entry",
  "pagePath": "pages/CheckListPage",
  "pageFullPath": "entry/src/main/ets/pages/CheckListPage",
  "integratedHsp": "false",
  "moduleType": "followWithHap"
});
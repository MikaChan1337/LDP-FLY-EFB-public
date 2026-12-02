/*
* class name:L&entry/src/main/ets/utils/SimTransport&;
* Source code created from a .abc file.
*/
export function emptyTelemetry() {
  return {
    "valid": false,
    "lat": 0,
    "lon": 0,
    "altFt": 0,
    "aglFt": 0,
    "pitch": 0,
    "heading": 0,
    "roll": 0,
    "ias": 0,
    "gs": 0,
    "vs": 0,
    "onGround": false,
    "gear": 1,
    "flaps": 0,
    "n1": 0,
    "landingVs": 0,
    "landingGs": 0,
    "landingIas": 0,
    "landingPitch": 0,
    "landingRunway": ""
  };
}
export class SimCmd {
  static GEAR_TOGGLE = "GEAR_TOGGLE";
  static FLAPS_UP = "FLAPS_UP";
  static FLAPS_DOWN = "FLAPS_DOWN";
  static PARKING_BRAKE_TOGGLE = "PARKING_BRAKE_TOGGLE";
  static AP_MASTER = "AP_MASTER";
  static AP_HDG = "AP_HDG";
  static AP_ALT = "AP_ALT";
  static AP_APR = "AP_APR";
  static AP_VS = "AP_VS";
  static SPEEDBRAKE_TOGGLE = "SPEEDBRAKE_TOGGLE";
  static THROTTLE_UP = "THROTTLE_UP";
  static THROTTLE_DOWN = "THROTTLE_DOWN";
  static BARO_STD = "BARO_STD";
  static LIGHT_LANDING_TOGGLE = "LIGHT_LANDING_TOGGLE";
  static LIGHT_BEACON_TOGGLE = "LIGHT_BEACON_TOGGLE";
  static LIGHT_STROBE_TOGGLE = "LIGHT_STROBE_TOGGLE";
  static LIGHT_NAV_TOGGLE = "LIGHT_NAV_TOGGLE";
  static VAR_THROTTLE = "THROTTLE";
  static VAR_HEADING_BUG = "HEADING_BUG";
  static VAR_ALTITUDE_BUG = "ALTITUDE_BUG";
  static VAR_SPEED_BUG = "SPEED_BUG";
  constructor() {}
}
export const SimPlatform = {
  XP: "XP",
  MSFS: "MSFS"
};
export const AXIS_AILERON = 0;
export const AXIS_ELEVATOR = 1;
export const AXIS_RUDDER = 2;
export const AXIS_THROTTLE = 3;
export const AXIS_BRAKE = 4;
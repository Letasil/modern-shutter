export interface ModernShutterCardConfig {
  type: "custom:modern-shutter";
  entity?: `cover.${string}`;
  backgroundImage?: string;
  name?: string;
  icon?: string;
  sunEntity?: "sun.sun" | `sensor.${string}`;
  temperature?: `weather.${string}` | `sensor.${string}`;
  illuminance?: `sensor.${string}`;
  showAuto?: boolean;
}
export type SolarAxes = "az" | "el" | "both";
export type TravelMode = "off" | "time" | "sun" | "reverseSun" | "angle" | "lux" | "hybrid" | "solar" | "timeSolar";
type Side = "open" | "close";
type Schedule = Partial<Record<`${Side}Mode`, TravelMode> & Record<`${Side}Axes`, SolarAxes> &
  Record<`${Side}${"Time"|"Clock"|"Sensor"|"LuxHelper"|"AngleHelper"}`, string> &
  Record<`${Side}${"Angle"|"Offset"|"Lux"|"AzStart"|"AzEnd"|"ElStart"|"ElEnd"}`, number>>;
export interface ShutterRules extends Schedule {
  week?: Array<Schedule & {previous?: boolean;openEnd?: string;closeEnd?: string}>; holidayInvert?:boolean;
  schema?: 1; enabled?: boolean; days?: number[];
  holiday?: boolean; holidayEntity?: string;
  shade?: boolean; shadeMode?: "combined"|"legacy"|"azimuth"|"independent"; axes?: SolarAxes;
  azStart?: number; azEnd?: number; elStart?: number; elEnd?: number;
  azEntity?: string; elEntity?: string; tempStart?: number; tempEnd?: number;
  holidayPolicy?: "skip"|"weekday"|"weekend"|"custom"; holidayOpenTime?: string; holidayCloseTime?: string; holidayShade?: boolean;
  tempEntity?: string; tempLimit?: number; luxEntity?: string; luxLimit?: number; altitude?: number;
  target?: number; shadeExit?: "hold"|"position"; exitPosition?: number;
}

export type CoverStyle = "auto"|"shutter"|"curtain"|"curtain_left"|"curtain_right"|"roller"|"venetian";
export interface CoverOptions {
  entity?: `cover.${string}`;
  name?: string;
  cover_type?: CoverStyle;
  invert_position?: boolean;
  window_sensor?: `binary_sensor.${string}`;
  block_close_if_open?: boolean;
}
type Colours = Partial<Record<`${"frame_color"|"slats_color"|"fabric_color"}${""|"_light"|"_dark"}`,string>>;
export interface ModernShutterCardConfig extends CoverOptions, Colours {
  title?: string; entities?: Array<CoverOptions | `cover.${string}`>;
  labels?: boolean; buttons_position?: "auto"|"left"|"right"; compact?: boolean;
  window_background?: string; weather_entity?: `weather.${string}`; animate_background?: boolean;
  show_group_controls?: boolean; show_window_grid?: boolean; show_percentage?: boolean;
  rollo_color?: string; show_buttons?: boolean; show_presets?: boolean; show_tilt?: boolean|"auto"; rtl?: boolean|"auto";
  presets?: Array<{label?:string;enabled?:boolean;position:number}>;
}

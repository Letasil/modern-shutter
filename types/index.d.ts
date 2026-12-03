export interface ModernShutterCardConfig {
  type: "custom:modern-shutter";
  entity: `cover.${string}`;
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
  schema?: 1; enabled?: boolean; days?: number[];
  presence?: "always"|"home"|"away"; person?: string; vacation?: string;
  pause?: "0"|"15"|"30"|"60"|"120"|"240"|"midnight"; holiday?: boolean; holidayEntity?: string;
  shade?: boolean; shadeMode?: "legacy"|"azimuth"; axes?: SolarAxes;
  azStart?: number; azEnd?: number; elStart?: number; elEnd?: number;
  tempEntity?: string; tempLimit?: number; luxEntity?: string; luxLimit?: number; altitude?: number;
  target?: number; shadeExit?: "hold"|"position"; exitPosition?: number;
}

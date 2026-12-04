import Class from '../../java/lang/Class';
export default class BatteryState {
    public static class: Class<BatteryState>;
    public static STATUS_CHARGING: number;
    public static STATUS_DISCHARGING: number;
    public static STATUS_FULL: number;
    public static STATUS_NOT_CHARGING: number;
    public static STATUS_UNKNOWN: number;
    public constructor();
    public getStatus(): number;
    public getCapacity(): number;
    public isPresent(): boolean;
}

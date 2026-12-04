import CpuUsageInfo from '../../android/os/CpuUsageInfo';
import Class from '../../java/lang/Class';
export default class HardwarePropertiesManager {
    public static class: Class<HardwarePropertiesManager>;
    public static UNDEFINED_TEMPERATURE: number;
    public static DEVICE_TEMPERATURE_CPU: number;
    public static TEMPERATURE_THROTTLING: number;
    public static TEMPERATURE_SHUTDOWN: number;
    public static TEMPERATURE_THROTTLING_BELOW_VR_MIN: number;
    public static DEVICE_TEMPERATURE_BATTERY: number;
    public static TEMPERATURE_CURRENT: number;
    public static DEVICE_TEMPERATURE_SKIN: number;
    public static DEVICE_TEMPERATURE_GPU: number;
    public constructor();
    public getDeviceTemperatures(param0: number, param1: number): number[];
    public getCpuUsages(): CpuUsageInfo[];
    public getFanSpeeds(): number[];
}

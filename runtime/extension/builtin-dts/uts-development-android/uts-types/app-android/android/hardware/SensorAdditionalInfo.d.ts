import Class from '../../java/lang/Class';
import Sensor from '../../android/hardware/Sensor';
export default class SensorAdditionalInfo {
    public static class: Class<SensorAdditionalInfo>;
    public serial: number;
    public floatValues: number[];
    public intValues: number[];
    public sensor: Sensor;
    public type: number;
    public static TYPE_SENSOR_PLACEMENT: number;
    public static TYPE_SAMPLING: number;
    public static TYPE_INTERNAL_TEMPERATURE: number;
    public static TYPE_FRAME_BEGIN: number;
    public static TYPE_FRAME_END: number;
    public static TYPE_VEC3_CALIBRATION: number;
    public static TYPE_UNTRACKED_DELAY: number;
    public constructor();
}

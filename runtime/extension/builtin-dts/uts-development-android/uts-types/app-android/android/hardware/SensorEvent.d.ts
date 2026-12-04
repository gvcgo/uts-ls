import Class from '../../java/lang/Class';
import Sensor from '../../android/hardware/Sensor';
export default class SensorEvent {
    public static class: Class<SensorEvent>;
    public timestamp: number;
    public accuracy: number;
    public sensor: Sensor;
    public values: number[];
    public constructor();
}

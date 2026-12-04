import Class from '../../java/lang/Class';
import Sensor from '../../android/hardware/Sensor';
export default class TriggerEvent {
    public static class: Class<TriggerEvent>;
    public timestamp: number;
    public sensor: Sensor;
    public values: number[];
    public constructor();
}

import SensorEvent from '../../android/hardware/SensorEvent';
import SensorEventListener2 from '../../android/hardware/SensorEventListener2';
import Class from '../../java/lang/Class';
import Sensor from '../../android/hardware/Sensor';
import SensorAdditionalInfo from '../../android/hardware/SensorAdditionalInfo';
export default class SensorEventCallback implements SensorEventListener2 {
    public static class: Class<SensorEventCallback>;
    public constructor();
    public onFlushCompleted(param0: Sensor): void;
    public onSensorAdditionalInfo(param0: SensorAdditionalInfo): void;
    public onSensorChanged(param0: SensorEvent): void;
    public onAccuracyChanged(param0: Sensor, param1: number): void;
}

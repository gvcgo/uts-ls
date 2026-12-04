import SensorEvent from '../../android/hardware/SensorEvent';
import Class from '../../java/lang/Class';
import Sensor from '../../android/hardware/Sensor';
export default interface SensorEventListener {
    onSensorChanged(param0: SensorEvent): void;
    onAccuracyChanged(param0: Sensor, param1: number): void;
}

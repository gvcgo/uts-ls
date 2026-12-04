import Class from '../../java/lang/Class';
import SensorEventListener from '../../android/hardware/SensorEventListener';
import Sensor from '../../android/hardware/Sensor';
export default interface SensorEventListener2 extends SensorEventListener {
    onFlushCompleted(param0: Sensor): void;
}

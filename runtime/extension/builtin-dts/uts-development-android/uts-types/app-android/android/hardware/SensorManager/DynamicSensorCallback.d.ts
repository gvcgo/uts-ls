import Class from '../../../java/lang/Class';
import Sensor from '../../../android/hardware/Sensor';
export default class DynamicSensorCallback {
    public static class: Class<DynamicSensorCallback>;
    public constructor();
    public onDynamicSensorConnected(param0: Sensor): void;
    public onDynamicSensorDisconnected(param0: Sensor): void;
}

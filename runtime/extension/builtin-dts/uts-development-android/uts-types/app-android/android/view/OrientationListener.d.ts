import Context from '../../android/content/Context';
import SensorListener from '../../android/hardware/SensorListener';
import Class from '../../java/lang/Class';
export default class OrientationListener implements SensorListener {
    public static class: Class<OrientationListener>;
    public static ORIENTATION_UNKNOWN: number;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: number);
    public onAccuracyChanged(param0: number, param1: number): void;
    public onSensorChanged(param0: number, param1: number[]): void;
    public onOrientationChanged(param0: number): void;
    public disable(): void;
    public enable(): void;
}

import Context from '../../android/content/Context';
import Class from '../../java/lang/Class';
export default class OrientationEventListener {
    public static class: Class<OrientationEventListener>;
    public static ORIENTATION_UNKNOWN: number;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: number);
    public canDetectOrientation(): boolean;
    public onOrientationChanged(param0: number): void;
    public disable(): void;
    public enable(): void;
}

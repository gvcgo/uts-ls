import Throwable from '../../../java/lang/Throwable';
import AndroidException from '../../../android/util/AndroidException';
import Class from '../../../java/lang/Class';
export default class CameraAccessException extends AndroidException {
    public static class: Class<CameraAccessException>;
    public static CAMERA_DISABLED: number;
    public static CAMERA_IN_USE: number;
    public static CAMERA_ERROR: number;
    public static MAX_CAMERAS_IN_USE: number;
    public static CAMERA_DISCONNECTED: number;
    public constructor(param0: number);
    public constructor(param0: number, param1: string);
    public constructor(param0: number, param1: Throwable);
    public constructor(param0: number, param1: string, param2: Throwable);
    public getReason(): number;
}

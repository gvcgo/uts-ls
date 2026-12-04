import CameraDevice from '../../../../android/hardware/camera2/CameraDevice';
import Class from '../../../../java/lang/Class';
export default class StateCallback {
    public static class: Class<StateCallback>;
    public static ERROR_CAMERA_DISABLED: number;
    public static ERROR_MAX_CAMERAS_IN_USE: number;
    public static ERROR_CAMERA_DEVICE: number;
    public static ERROR_CAMERA_SERVICE: number;
    public static ERROR_CAMERA_IN_USE: number;
    public constructor();
    public onError(param0: CameraDevice, param1: number): void;
    public onClosed(param0: CameraDevice): void;
    public onDisconnected(param0: CameraDevice): void;
    public onOpened(param0: CameraDevice): void;
}

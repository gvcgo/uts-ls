import CameraOfflineSession from '../../../../android/hardware/camera2/CameraOfflineSession';
import Class from '../../../../java/lang/Class';
export default class CameraOfflineSessionCallback {
    public static class: Class<CameraOfflineSessionCallback>;
    public static STATUS_INTERNAL_ERROR: number;
    public constructor();
    public onIdle(param0: CameraOfflineSession): void;
    public onSwitchFailed(param0: CameraOfflineSession): void;
    public onError(param0: CameraOfflineSession, param1: number): void;
    public onClosed(param0: CameraOfflineSession): void;
    public onReady(param0: CameraOfflineSession): void;
}

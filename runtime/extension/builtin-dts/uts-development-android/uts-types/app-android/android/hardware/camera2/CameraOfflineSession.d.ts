import CameraCaptureSession from '../../../android/hardware/camera2/CameraCaptureSession';
import Class from '../../../java/lang/Class';
import CameraOfflineSessionCallback from '../../../android/hardware/camera2/CameraOfflineSession/CameraOfflineSessionCallback';
export default class CameraOfflineSession extends CameraCaptureSession {
    public static class: Class<CameraOfflineSession>;
    static CameraOfflineSessionCallback: typeof CameraOfflineSessionCallback;
    public constructor();
    public close(): void;
}

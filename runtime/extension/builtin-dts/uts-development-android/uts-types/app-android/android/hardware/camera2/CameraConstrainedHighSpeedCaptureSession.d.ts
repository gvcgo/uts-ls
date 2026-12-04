import List from '../../../java/util/List';
import CameraCaptureSession from '../../../android/hardware/camera2/CameraCaptureSession';
import Class from '../../../java/lang/Class';
import CaptureRequest from '../../../android/hardware/camera2/CaptureRequest';
export default class CameraConstrainedHighSpeedCaptureSession extends CameraCaptureSession {
    public static class: Class<CameraConstrainedHighSpeedCaptureSession>;
    public constructor();
    public createHighSpeedRequestList(param0: CaptureRequest): List<any>;
}

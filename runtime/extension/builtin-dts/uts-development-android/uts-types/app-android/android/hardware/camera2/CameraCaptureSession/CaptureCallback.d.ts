import CaptureResult from '../../../../android/hardware/camera2/CaptureResult';
import Surface from '../../../../android/view/Surface';
import CameraCaptureSession from '../../../../android/hardware/camera2/CameraCaptureSession';
import CaptureFailure from '../../../../android/hardware/camera2/CaptureFailure';
import Class from '../../../../java/lang/Class';
import TotalCaptureResult from '../../../../android/hardware/camera2/TotalCaptureResult';
import CaptureRequest from '../../../../android/hardware/camera2/CaptureRequest';
export default class CaptureCallback {
    public static class: Class<CaptureCallback>;
    public constructor();
    public onCaptureStarted(param0: CameraCaptureSession, param1: CaptureRequest, param2: number, param3: number): void;
    public onCaptureBufferLost(param0: CameraCaptureSession, param1: CaptureRequest, param2: Surface, param3: number): void;
    public onCaptureCompleted(param0: CameraCaptureSession, param1: CaptureRequest, param2: TotalCaptureResult): void;
    public onCaptureSequenceCompleted(param0: CameraCaptureSession, param1: number, param2: number): void;
    public onCaptureFailed(param0: CameraCaptureSession, param1: CaptureRequest, param2: CaptureFailure): void;
    public onCaptureSequenceAborted(param0: CameraCaptureSession, param1: number): void;
    public onCaptureProgressed(param0: CameraCaptureSession, param1: CaptureRequest, param2: CaptureResult): void;
}

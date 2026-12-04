import CameraExtensionSession from '../../../../android/hardware/camera2/CameraExtensionSession';
import Class from '../../../../java/lang/Class';
import CaptureRequest from '../../../../android/hardware/camera2/CaptureRequest';
export default class ExtensionCaptureCallback {
    public static class: Class<ExtensionCaptureCallback>;
    public constructor();
    public onCaptureProcessStarted(param0: CameraExtensionSession, param1: CaptureRequest): void;
    public onCaptureSequenceAborted(param0: CameraExtensionSession, param1: number): void;
    public onCaptureStarted(param0: CameraExtensionSession, param1: CaptureRequest, param2: number): void;
    public onCaptureSequenceCompleted(param0: CameraExtensionSession, param1: number): void;
    public onCaptureFailed(param0: CameraExtensionSession, param1: CaptureRequest): void;
}

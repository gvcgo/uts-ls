import Surface from '../../../../android/view/Surface';
import CameraCaptureSession from '../../../../android/hardware/camera2/CameraCaptureSession';
import Class from '../../../../java/lang/Class';
export default class StateCallback {
    public static class: Class<StateCallback>;
    public constructor();
    public onReady(param0: CameraCaptureSession): void;
    public onActive(param0: CameraCaptureSession): void;
    public onClosed(param0: CameraCaptureSession): void;
    public onConfigured(param0: CameraCaptureSession): void;
    public onConfigureFailed(param0: CameraCaptureSession): void;
    public onCaptureQueueEmpty(param0: CameraCaptureSession): void;
    public onSurfacePrepared(param0: CameraCaptureSession, param1: Surface): void;
}

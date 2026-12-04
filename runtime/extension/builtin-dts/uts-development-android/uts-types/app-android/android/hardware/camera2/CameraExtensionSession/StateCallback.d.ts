import CameraExtensionSession from '../../../../android/hardware/camera2/CameraExtensionSession';
import Class from '../../../../java/lang/Class';
export default class StateCallback {
    public static class: Class<StateCallback>;
    public constructor();
    public onConfigureFailed(param0: CameraExtensionSession): void;
    public onClosed(param0: CameraExtensionSession): void;
    public onConfigured(param0: CameraExtensionSession): void;
}

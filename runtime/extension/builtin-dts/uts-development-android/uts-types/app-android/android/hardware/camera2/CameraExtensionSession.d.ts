import Executor from '../../../java/util/concurrent/Executor';
import ExtensionCaptureCallback from '../../../android/hardware/camera2/CameraExtensionSession/ExtensionCaptureCallback';
import CameraDevice from '../../../android/hardware/camera2/CameraDevice';
import Class from '../../../java/lang/Class';
import StateCallback from '../../../android/hardware/camera2/CameraExtensionSession/StateCallback';
import CaptureRequest from '../../../android/hardware/camera2/CaptureRequest';
import AutoCloseable from '../../../java/lang/AutoCloseable';
export default class CameraExtensionSession implements AutoCloseable {
    public static class: Class<CameraExtensionSession>;
    static StateCallback: typeof StateCallback;
    static ExtensionCaptureCallback: typeof ExtensionCaptureCallback;
    public constructor();
    public close(): void;
    public setRepeatingRequest(param0: CaptureRequest, param1: Executor, param2: ExtensionCaptureCallback): number;
    public getDevice(): CameraDevice;
    public capture(param0: CaptureRequest, param1: Executor, param2: ExtensionCaptureCallback): number;
    public stopRepeating(): void;
}

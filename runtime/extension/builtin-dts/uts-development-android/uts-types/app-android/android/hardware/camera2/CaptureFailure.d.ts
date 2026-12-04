import Class from '../../../java/lang/Class';
import CaptureRequest from '../../../android/hardware/camera2/CaptureRequest';
export default class CaptureFailure {
    public static class: Class<CaptureFailure>;
    public static REASON_FLUSHED: number;
    public static REASON_ERROR: number;
    public constructor();
    public getSequenceId(): number;
    public wasImageCaptured(): boolean;
    public getReason(): number;
    public getRequest(): CaptureRequest;
    public getFrameNumber(): number;
    public getPhysicalCameraId(): string;
}

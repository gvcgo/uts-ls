import VideoProfile from '../../../android/telecom/VideoProfile';
import Surface from '../../../android/view/Surface';
import Handler from '../../../android/os/Handler';
import Callback from '../../../android/telecom/InCallService/VideoCall/Callback';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class VideoCall {
    public static class: Class<VideoCall>;
    static Callback: typeof Callback;
    public constructor();
    public setZoom(param0: number): void;
    public setCamera(param0: string): void;
    public setDisplaySurface(param0: Surface): void;
    public registerCallback(param0: Callback, param1: Handler): void;
    public sendSessionModifyResponse(param0: VideoProfile): void;
    public requestCameraCapabilities(): void;
    public requestCallDataUsage(): void;
    public setDeviceOrientation(param0: number): void;
    public registerCallback(param0: Callback): void;
    public sendSessionModifyRequest(param0: VideoProfile): void;
    public setPreviewSurface(param0: Surface): void;
    public unregisterCallback(param0: Callback): void;
    public setPauseImage(param0: Uri): void;
}

import Callback from '../../../android/telecom/RemoteConnection/VideoProvider/Callback';
import VideoProfile from '../../../android/telecom/VideoProfile';
import Surface from '../../../android/view/Surface';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class VideoProvider {
    public static class: Class<VideoProvider>;
    static Callback: typeof Callback;
    public constructor();
    public setZoom(param0: number): void;
    public setCamera(param0: string): void;
    public setDisplaySurface(param0: Surface): void;
    public unregisterCallback(param0: Callback): void;
    public sendSessionModifyRequest(param0: VideoProfile, param1: VideoProfile): void;
    public sendSessionModifyResponse(param0: VideoProfile): void;
    public requestCameraCapabilities(): void;
    public requestCallDataUsage(): void;
    public setDeviceOrientation(param0: number): void;
    public registerCallback(param0: Callback): void;
    public setPreviewSurface(param0: Surface): void;
    public setPauseImage(param0: Uri): void;
}

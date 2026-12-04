import VideoProfile from '../../../../android/telecom/VideoProfile';
import CameraCapabilities from '../../../../android/telecom/VideoProfile/CameraCapabilities';
import Class from '../../../../java/lang/Class';
export default class Callback {
    public static class: Class<Callback>;
    public constructor();
    public onSessionModifyResponseReceived(param0: number, param1: VideoProfile, param2: VideoProfile): void;
    public onSessionModifyRequestReceived(param0: VideoProfile): void;
    public onPeerDimensionsChanged(param0: number, param1: number): void;
    public onCallDataUsageChanged(param0: number): void;
    public onVideoQualityChanged(param0: number): void;
    public onCameraCapabilitiesChanged(param0: CameraCapabilities): void;
    public onCallSessionEvent(param0: number): void;
}

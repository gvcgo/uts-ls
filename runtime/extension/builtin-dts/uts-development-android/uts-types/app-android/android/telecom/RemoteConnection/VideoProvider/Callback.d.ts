import VideoProfile from '../../../../android/telecom/VideoProfile';
import CameraCapabilities from '../../../../android/telecom/VideoProfile/CameraCapabilities';
import VideoProvider from '../../../../android/telecom/RemoteConnection/VideoProvider';
import Class from '../../../../java/lang/Class';
export default class Callback {
    public static class: Class<Callback>;
    public constructor();
    public onSessionModifyResponseReceived(param0: VideoProvider, param1: number, param2: VideoProfile, param3: VideoProfile): void;
    public onSessionModifyRequestReceived(param0: VideoProvider, param1: VideoProfile): void;
    public onCameraCapabilitiesChanged(param0: VideoProvider, param1: CameraCapabilities): void;
    public onVideoQualityChanged(param0: VideoProvider, param1: number): void;
    public onCallSessionEvent(param0: VideoProvider, param1: number): void;
    public onPeerDimensionsChanged(param0: VideoProvider, param1: number, param2: number): void;
    public onCallDataUsageChanged(param0: VideoProvider, param1: number): void;
}

import RouteInfo from '../../../android/media/MediaRouter/RouteInfo';
import Class from '../../../java/lang/Class';
export default class VolumeCallback {
    public static class: Class<VolumeCallback>;
    public constructor();
    public onVolumeSetRequest(param0: RouteInfo, param1: number): void;
    public onVolumeUpdateRequest(param0: RouteInfo, param1: number): void;
}

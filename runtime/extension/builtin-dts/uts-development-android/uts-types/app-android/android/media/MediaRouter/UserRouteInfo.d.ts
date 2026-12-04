import VolumeCallback from '../../../android/media/MediaRouter/VolumeCallback';
import RemoteControlClient from '../../../android/media/RemoteControlClient';
import CharSequence from '../../../java/lang/CharSequence';
import RouteInfo from '../../../android/media/MediaRouter/RouteInfo';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
export default class UserRouteInfo extends RouteInfo {
    public static class: Class<UserRouteInfo>;
    public constructor();
    public setStatus(param0: CharSequence): void;
    public setVolumeCallback(param0: VolumeCallback): void;
    public requestSetVolume(param0: number): void;
    public setName(param0: number): void;
    public setPlaybackStream(param0: number): void;
    public setName(param0: CharSequence): void;
    public setVolume(param0: number): void;
    public setVolumeHandling(param0: number): void;
    public setVolumeMax(param0: number): void;
    public setIconDrawable(param0: Drawable): void;
    public getRemoteControlClient(): RemoteControlClient;
    public requestUpdateVolume(param0: number): void;
    public setIconResource(param0: number): void;
    public setDescription(param0: CharSequence): void;
    public setRemoteControlClient(param0: RemoteControlClient): void;
    public setPlaybackType(param0: number): void;
}

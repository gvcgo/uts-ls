import RouteGroup from '../../../android/media/MediaRouter/RouteGroup';
import MediaRouter from '../../../android/media/MediaRouter';
import RouteInfo from '../../../android/media/MediaRouter/RouteInfo';
import Class from '../../../java/lang/Class';
import Callback from '../../../android/media/MediaRouter/Callback';
export default class SimpleCallback extends Callback {
    public static class: Class<SimpleCallback>;
    public constructor();
    public onRouteUnselected(param0: MediaRouter, param1: number, param2: RouteInfo): void;
    public onRouteAdded(param0: MediaRouter, param1: RouteInfo): void;
    public onRouteUngrouped(param0: MediaRouter, param1: RouteInfo, param2: RouteGroup): void;
    public onRouteChanged(param0: MediaRouter, param1: RouteInfo): void;
    public onRouteSelected(param0: MediaRouter, param1: number, param2: RouteInfo): void;
    public onRouteRemoved(param0: MediaRouter, param1: RouteInfo): void;
    public onRouteVolumeChanged(param0: MediaRouter, param1: RouteInfo): void;
    public onRouteGrouped(param0: MediaRouter, param1: RouteInfo, param2: RouteGroup, param3: number): void;
}

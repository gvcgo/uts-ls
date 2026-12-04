import RouteInfo from '../../../android/media/MediaRouter/RouteInfo';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
export default class RouteGroup extends RouteInfo {
    public static class: Class<RouteGroup>;
    public constructor();
    public removeRoute(param0: number): void;
    public getRouteCount(): number;
    public toString(): string;
    public addRoute(param0: RouteInfo): void;
    public getRouteAt(param0: number): RouteInfo;
    public requestSetVolume(param0: number): void;
    public requestUpdateVolume(param0: number): void;
    public addRoute(param0: RouteInfo, param1: number): void;
    public setIconResource(param0: number): void;
    public removeRoute(param0: RouteInfo): void;
    public setIconDrawable(param0: Drawable): void;
}

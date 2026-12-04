import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default class RouteCallback {
    public static class: Class<RouteCallback>;
    public constructor();
    public onRoutesRemoved(param0: List<any>): void;
    public onRoutesChanged(param0: List<any>): void;
    public onRoutesAdded(param0: List<any>): void;
}

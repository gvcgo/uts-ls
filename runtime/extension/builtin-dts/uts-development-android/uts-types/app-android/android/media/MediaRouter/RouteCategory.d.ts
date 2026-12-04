import Context from '../../../android/content/Context';
import List from '../../../java/util/List';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
export default class RouteCategory {
    public static class: Class<RouteCategory>;
    public constructor();
    public toString(): string;
    public getName(param0: Context): CharSequence;
    public getName(): CharSequence;
    public isGroupable(): boolean;
    public getRoutes(param0: List<any>): List<any>;
    public getSupportedTypes(): number;
}

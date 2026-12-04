import List from '../../../../java/util/List';
import NoopImpl from '../../../../androidx/core/content/pm/ShortcutInfoCompatSaver/NoopImpl';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class ShortcutInfoCompatSaver<T> {
    public static class: Class<ShortcutInfoCompatSaver<any>>;
    static NoopImpl: typeof NoopImpl;
    public constructor();
    public addShortcuts(param0: List<any>): Object;
    public getShortcuts(): List<any>;
    public removeAllShortcuts(): Object;
    public removeShortcuts(param0: List<any>): Object;
}

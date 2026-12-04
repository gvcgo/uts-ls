import Entry from '../../../../androidx/arch/core/internal/SafeIterableMap/Entry';
import SafeIterableMap from '../../../../androidx/arch/core/internal/SafeIterableMap';
import Entry from '../../../../java/util/Map/Entry';
import Object from '../../../../java/lang/Object';
import HashMap from '../../../../java/util/HashMap';
import Class from '../../../../java/lang/Class';
export default class FastSafeIterableMap<K, V> extends SafeIterableMap {
    public static class: Class<FastSafeIterableMap<any, any>>;
    public constructor();
    public contains(param0: Object): boolean;
    public remove(param0: Object): Object;
    protected get(param0: Object): Entry<any, any>;
    public putIfAbsent(param0: Object, param1: Object): Object;
    public ceil(param0: Object): Entry<any, any>;
}

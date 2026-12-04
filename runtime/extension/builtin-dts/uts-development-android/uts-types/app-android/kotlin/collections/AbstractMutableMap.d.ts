import KMutableMap from '../../kotlin/jvm/internal/markers/KMutableMap';
import AbstractMap from '../../java/util/AbstractMap';
import Collection from '../../java/util/Collection';
import Map from '../../java/util/Map';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class AbstractMutableMap<K, V> extends AbstractMap implements Map, KMutableMap {
    public static class: Class<AbstractMutableMap<any, any>>;
    protected constructor();
    public getSize(): number;
    public keySet(): Set<any>;
    public size(): number;
    public getValues(): Collection<any>;
    public getKeys(): Set<any>;
    public values(): Collection<any>;
    public entrySet(): Set<any>;
    public put(param0: Object, param1: Object): Object | undefined;
    public getEntries(): Set<any>;
}

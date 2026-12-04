import Collection from '../../java/util/Collection';
import Map from '../../java/util/Map';
import Set from '../../java/util/Set';
import MapCollections from '../../androidx/collection/MapCollections';
import Class from '../../java/lang/Class';
import SimpleArrayMap from '../../androidx/collection/SimpleArrayMap';
export default class ArrayMap<K, V> extends SimpleArrayMap implements Map {
    public static class: Class<ArrayMap<any, any>>;
    public mCollections: MapCollections<any, any>;
    public constructor(param0: number);
    public constructor(param0: SimpleArrayMap<any, any>);
    public constructor();
    public removeAll(param0: Collection<any>): boolean;
    public containsAll(param0: Collection<any>): boolean;
    public values(): Collection<any>;
    public putAll(param0: Map<any, any>): void;
    public keySet(): Set<any>;
    public retainAll(param0: Collection<any>): boolean;
    public entrySet(): Set<any>;
}

import Collection from '../../java/util/Collection';
import Map from '../../java/util/Map';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Comparator from '../../java/util/Comparator';
export default interface SortedMap<K, V> extends Map {
    firstKey(): Object;
    keySet(): Set<any>;
    lastKey(): Object;
    subMap(param0: Object, param1: Object): SortedMap<any, any>;
    tailMap(param0: Object): SortedMap<any, any>;
    comparator(): Comparator<any>;
    values(): Collection<any>;
    headMap(param0: Object): SortedMap<any, any>;
    entrySet(): Set<any>;
}

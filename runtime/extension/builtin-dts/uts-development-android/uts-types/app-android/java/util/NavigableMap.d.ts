import Entry from '../../java/util/Map/Entry';
import NavigableSet from '../../java/util/NavigableSet';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import SortedMap from '../../java/util/SortedMap';
export default interface NavigableMap<K, V> extends SortedMap {
    pollLastEntry(): Entry<any, any>;
    navigableKeySet(): NavigableSet<any>;
    higherKey(param0: Object): Object;
    subMap(param0: Object, param1: boolean, param2: Object, param3: boolean): NavigableMap<any, any>;
    subMap(param0: Object, param1: Object): SortedMap<any, any>;
    floorKey(param0: Object): Object;
    higherEntry(param0: Object): Entry<any, any>;
    ceilingKey(param0: Object): Object;
    pollFirstEntry(): Entry<any, any>;
    headMap(param0: Object): SortedMap<any, any>;
    lowerKey(param0: Object): Object;
    floorEntry(param0: Object): Entry<any, any>;
    descendingMap(): NavigableMap<any, any>;
    tailMap(param0: Object, param1: boolean): NavigableMap<any, any>;
    lastEntry(): Entry<any, any>;
    tailMap(param0: Object): SortedMap<any, any>;
    ceilingEntry(param0: Object): Entry<any, any>;
    lowerEntry(param0: Object): Entry<any, any>;
    descendingKeySet(): NavigableSet<any>;
    headMap(param0: Object, param1: boolean): NavigableMap<any, any>;
    firstEntry(): Entry<any, any>;
}

import Set from '../../../java/util/Set';
import NavigableSet from '../../../java/util/NavigableSet';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import NavigableMap from '../../../java/util/NavigableMap';
import SortedMap from '../../../java/util/SortedMap';
import ConcurrentMap from '../../../java/util/concurrent/ConcurrentMap';
export default interface ConcurrentNavigableMap<K, V> extends ConcurrentMap, NavigableMap {
    keySet(): NavigableSet<any>;
    navigableKeySet(): NavigableSet<any>;
    subMap(param0: Object, param1: boolean, param2: Object, param3: boolean): NavigableMap<any, any>;
    subMap(param0: Object, param1: Object): SortedMap<any, any>;
    subMap(param0: Object, param1: Object): ConcurrentNavigableMap<any, any>;
    tailMap(param0: Object): ConcurrentNavigableMap<any, any>;
    headMap(param0: Object): SortedMap<any, any>;
    descendingMap(): ConcurrentNavigableMap<any, any>;
    descendingMap(): NavigableMap<any, any>;
    subMap(param0: Object, param1: boolean, param2: Object, param3: boolean): ConcurrentNavigableMap<any, any>;
    tailMap(param0: Object, param1: boolean): NavigableMap<any, any>;
    keySet(): Set<any>;
    tailMap(param0: Object): SortedMap<any, any>;
    headMap(param0: Object): ConcurrentNavigableMap<any, any>;
    tailMap(param0: Object, param1: boolean): ConcurrentNavigableMap<any, any>;
    headMap(param0: Object, param1: boolean): ConcurrentNavigableMap<any, any>;
    descendingKeySet(): NavigableSet<any>;
    headMap(param0: Object, param1: boolean): NavigableMap<any, any>;
}

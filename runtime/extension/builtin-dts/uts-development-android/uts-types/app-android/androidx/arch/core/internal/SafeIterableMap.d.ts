import Entry from '../../../../androidx/arch/core/internal/SafeIterableMap/Entry';
import Iterator from '../../../../java/util/Iterator';
import IteratorWithAdditions from '../../../../androidx/arch/core/internal/SafeIterableMap/IteratorWithAdditions';
import Iterable from '../../../../java/lang/Iterable';
import Entry from '../../../../java/util/Map/Entry';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import WeakHashMap from '../../../../java/util/WeakHashMap';
export default class SafeIterableMap<K, V> implements Iterable {
    public static class: Class<SafeIterableMap<any, any>>;
    public mStart: Entry<any, any>;
    public constructor();
    public toString(): string;
    protected put(param0: Object, param1: Object): Entry<any, any>;
    public iterator(): Iterator<any>;
    public equals(param0: Object): boolean;
    public iteratorWithAdditions(): IteratorWithAdditions;
    public descendingIterator(): Iterator<any>;
    public size(): number;
    public remove(param0: Object): Object;
    public newest(): Entry<any, any>;
    protected get(param0: Object): Entry<any, any>;
    public putIfAbsent(param0: Object, param1: Object): Object;
    public eldest(): Entry<any, any>;
    public hashCode(): number;
}

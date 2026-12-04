import Iterator from '../../java/util/Iterator';
import SortedSet from '../../java/util/SortedSet';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface NavigableSet<E> extends SortedSet {
    tailSet(param0: Object, param1: boolean): NavigableSet<any>;
    lower(param0: Object): Object;
    higher(param0: Object): Object;
    pollLast(): Object;
    iterator(): Iterator<any>;
    descendingSet(): NavigableSet<any>;
    ceiling(param0: Object): Object;
    headSet(param0: Object, param1: boolean): NavigableSet<any>;
    headSet(param0: Object): SortedSet<any>;
    tailSet(param0: Object): SortedSet<any>;
    descendingIterator(): Iterator<any>;
    subSet(param0: Object, param1: boolean, param2: Object, param3: boolean): NavigableSet<any>;
    pollFirst(): Object;
    subSet(param0: Object, param1: Object): SortedSet<any>;
    floor(param0: Object): Object;
}

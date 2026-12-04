import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Comparator from '../../java/util/Comparator';
import Spliterator from '../../java/util/Spliterator';
export default interface SortedSet<E> extends Set {
    tailSet(param0: Object): SortedSet<any>;
    first(): Object;
    last(): Object;
    subSet(param0: Object, param1: Object): SortedSet<any>;
    comparator(): Comparator<any>;
    spliterator(): Spliterator<any>;
    headSet(param0: Object): SortedSet<any>;
}

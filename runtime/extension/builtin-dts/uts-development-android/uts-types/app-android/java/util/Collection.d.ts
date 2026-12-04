import Iterator from '../../java/util/Iterator';
import Predicate from '../../java/util/function/Predicate';
import Iterable from '../../java/lang/Iterable';
import Stream from '../../java/util/stream/Stream';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Spliterator from '../../java/util/Spliterator';
export default interface Collection<E> extends Iterable {
    contains(param0: Object): boolean;
    iterator(): Iterator<any>;
    equals(param0: Object): boolean;
    remove(param0: Object): boolean;
    toArray<T>(param0: Object[]): Object[];
    removeAll(param0: Collection<any>): boolean;
    isEmpty(): boolean;
    stream(): Stream<any>;
    containsAll(param0: Collection<any>): boolean;
    spliterator(): Spliterator<any>;
    parallelStream(): Stream<any>;
    add(param0: Object): boolean;
    size(): number;
    addAll(param0: Collection<any>): boolean;
    removeIf(param0: Predicate<any>): boolean;
    clear(): void;
    retainAll(param0: Collection<any>): boolean;
    toArray(): Object[];
    hashCode(): number;
}

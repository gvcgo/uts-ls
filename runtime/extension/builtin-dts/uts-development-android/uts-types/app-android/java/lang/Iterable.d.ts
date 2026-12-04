import Consumer from '../../java/util/function/Consumer';
import Iterator from '../../java/util/Iterator';
import Class from '../../java/lang/Class';
import Spliterator from '../../java/util/Spliterator';
export default interface Iterable<T> {
    iterator(): Iterator<any>;
    spliterator(): Spliterator<any>;
    forEach(param0: Consumer<any>): void;
}

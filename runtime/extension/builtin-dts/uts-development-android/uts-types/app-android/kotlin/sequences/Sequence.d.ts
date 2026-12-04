import Iterator from '../../java/util/Iterator';
import Class from '../../java/lang/Class';
export default interface Sequence<T> {
    iterator(): Iterator<any>;
}

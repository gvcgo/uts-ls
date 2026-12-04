import Iterator from '../../java/util/Iterator';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default interface Grouping<T, K> {
    sourceIterator(): Iterator<any>;
    keyOf(param0: Object): Object;
}

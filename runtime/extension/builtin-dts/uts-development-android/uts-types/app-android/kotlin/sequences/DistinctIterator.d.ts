import HashSet from '../../java/util/HashSet';
import Iterator from '../../java/util/Iterator';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
import AbstractIterator from '../../kotlin/collections/AbstractIterator';
export default class DistinctIterator<T, K> extends AbstractIterator {
    public static class: Class<DistinctIterator<any, any>>;
    public constructor(param0: Iterator<any>, param1: Function1<any>);
    protected computeNext(): void;
}

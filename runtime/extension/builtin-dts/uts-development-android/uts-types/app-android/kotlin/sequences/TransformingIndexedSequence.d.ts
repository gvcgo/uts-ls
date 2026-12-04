import Iterator from '../../java/util/Iterator';
import Sequence from '../../kotlin/sequences/Sequence';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
export default class TransformingIndexedSequence<T, R> implements Sequence {
    public static class: Class<TransformingIndexedSequence<any, any>>;
    public constructor(param0: Sequence<any>, param1: Function2<any>);
    public iterator(): Iterator<any>;
}

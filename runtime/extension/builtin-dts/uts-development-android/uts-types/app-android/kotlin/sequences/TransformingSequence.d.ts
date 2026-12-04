import Iterator from '../../java/util/Iterator';
import Sequence from '../../kotlin/sequences/Sequence';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
export default class TransformingSequence<T, R> implements Sequence {
    public static class: Class<TransformingSequence<any, any>>;
    public constructor(param0: Sequence<any>, param1: Function1<any>);
    public iterator(): Iterator<any>;
}

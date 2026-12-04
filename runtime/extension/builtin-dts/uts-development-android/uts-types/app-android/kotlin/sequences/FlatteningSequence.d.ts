import Iterator from '../../java/util/Iterator';
import Sequence from '../../kotlin/sequences/Sequence';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
export default class FlatteningSequence<T, R, E> implements Sequence {
    public static class: Class<FlatteningSequence<any, any, any>>;
    public constructor(param0: Sequence<any>, param1: Function1<any>, param2: Function1<any>);
    public iterator(): Iterator<any>;
}

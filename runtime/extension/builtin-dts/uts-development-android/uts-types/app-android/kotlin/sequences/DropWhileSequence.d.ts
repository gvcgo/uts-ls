import Iterator from '../../java/util/Iterator';
import Sequence from '../../kotlin/sequences/Sequence';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
export default class DropWhileSequence<T> implements Sequence {
    public static class: Class<DropWhileSequence<any>>;
    public constructor(param0: Sequence<any>, param1: Function1<any>);
    public iterator(): Iterator<any>;
}

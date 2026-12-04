import Iterator from '../../java/util/Iterator';
import Sequence from '../../kotlin/sequences/Sequence';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
import Function0 from '../../kotlin/jvm/functions/Function0';
export default class GeneratorSequence<T> implements Sequence {
    public static class: Class<GeneratorSequence<any>>;
    public constructor(param0: Function0<any>, param1: Function1<any>);
    public iterator(): Iterator<any>;
}

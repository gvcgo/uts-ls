import Iterator from '../../java/util/Iterator';
import SequencesKt__SequencesJVMKt from '../../kotlin/sequences/SequencesKt__SequencesJVMKt';
import Sequence from '../../kotlin/sequences/Sequence';
import Pair from '../../kotlin/Pair';
import Object from '../../java/lang/Object';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
import Function0 from '../../kotlin/jvm/functions/Function0';
import Random from '../../kotlin/random/Random';
export default class SequencesKt__SequencesKt extends SequencesKt__SequencesJVMKt {
    public static class: Class<SequencesKt__SequencesKt>;
    public constructor();
    public static ifEmpty<T>(param0: Sequence<any>, param1: Function0<any>): Sequence<any>;
    public static shuffled<T>(param0: Sequence<any>, param1: Random): Sequence<any>;
    public static constrainOnce<T>(param0: Sequence<any>): Sequence<any>;
    public static flatten<T>(param0: Sequence<any>): Sequence<any>;
    public static emptySequence<T>(): Sequence<any>;
    public static flattenSequenceOfIterable<T>(param0: Sequence<any>): Sequence<any>;
    public static generateSequence<T>(param0: Object | undefined, param1: Function1<any>): Sequence<any>;
    public static unzip<T, R>(param0: Sequence<any>): Pair<any, any>;
    public static generateSequence<T>(param0: Function0<any>, param1: Function1<any>): Sequence<any>;
    public static sequenceOf<T>(param0: Object[]): Sequence<any>;
    public static generateSequence<T>(param0: Function0<any>): Sequence<any>;
    public static flatMapIndexed<T, C, R>(param0: Sequence<any>, param1: Function2<any>, param2: Function1<any>): Sequence<any>;
    public static shuffled<T>(param0: Sequence<any>): Sequence<any>;
    public static asSequence<T>(param0: Iterator<any>): Sequence<any>;
}

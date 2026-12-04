import Continuation from '../../kotlin/coroutines/Continuation';
import Iterator from '../../java/util/Iterator';
import Sequence from '../../kotlin/sequences/Sequence';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Iterable from '../../java/lang/Iterable';
export default class SequenceScope<T> {
    public static class: Class<SequenceScope<any>>;
    public constructor();
    public yieldAll(param0: Iterator<any>, param1: Continuation<any>): Object | undefined;
    public yield(param0: Object, param1: Continuation<any>): Object | undefined;
    public yieldAll(param0: Iterable<any>, param1: Continuation<any>): Object | undefined;
    public yieldAll(param0: Sequence<any>, param1: Continuation<any>): Object | undefined;
}

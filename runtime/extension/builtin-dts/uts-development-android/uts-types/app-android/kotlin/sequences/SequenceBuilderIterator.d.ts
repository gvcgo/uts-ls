import Throwable from '../../java/lang/Throwable';
import Continuation from '../../kotlin/coroutines/Continuation';
import Iterator from '../../java/util/Iterator';
import Sequence from '../../kotlin/sequences/Sequence';
import KMappedMarker from '../../kotlin/jvm/internal/markers/KMappedMarker';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import Iterable from '../../java/lang/Iterable';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import SequenceScope from '../../kotlin/sequences/SequenceScope';
export default class SequenceBuilderIterator<T> extends SequenceScope implements Iterator, Continuation, KMappedMarker {
    public static class: Class<SequenceBuilderIterator<any>>;
    public constructor();
    public yieldAll(param0: Iterator<any>, param1: Continuation<any>): Object | undefined;
    public remove(): void;
    public setNextStep(param0: Continuation<any> | undefined): void;
    public resumeWith(param0: Object): void;
    public yieldAll(param0: Sequence<any>, param1: Continuation<any>): Object | undefined;
    public hasNext(): boolean;
    public next(): Object;
    public yield(param0: Object, param1: Continuation<any>): Object | undefined;
    public yieldAll(param0: Iterable<any>, param1: Continuation<any>): Object | undefined;
    public getContext(): CoroutineContext;
    public getNextStep(): Continuation<any> | undefined;
}

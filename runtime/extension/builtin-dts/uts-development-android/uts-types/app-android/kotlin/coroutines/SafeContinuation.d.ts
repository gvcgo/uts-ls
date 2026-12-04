import Continuation from '../../kotlin/coroutines/Continuation';
import CoroutineStackFrame from '../../kotlin/coroutines/jvm/internal/CoroutineStackFrame';
import Companion from '../../kotlin/coroutines/SafeContinuation/Companion';
import AtomicReferenceFieldUpdater from '../../java/util/concurrent/atomic/AtomicReferenceFieldUpdater';
import StackTraceElement from '../../java/lang/StackTraceElement';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default class SafeContinuation<T> implements Continuation, CoroutineStackFrame {
    public static class: Class<SafeContinuation<any>>;
    public constructor(param0: Continuation<any>, param1: Object | undefined);
    public constructor(param0: Continuation<any>);
    public getStackTraceElement(): StackTraceElement | undefined;
    public toString(): string;
    public resumeWith(param0: Object): void;
    public getCallerFrame(): CoroutineStackFrame | undefined;
    public getOrThrow(): Object | undefined;
    public getContext(): CoroutineContext;
}

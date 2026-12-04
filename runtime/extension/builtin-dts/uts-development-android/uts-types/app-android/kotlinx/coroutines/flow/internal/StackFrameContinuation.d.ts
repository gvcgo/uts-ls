import Continuation from '../../../../kotlin/coroutines/Continuation';
import CoroutineStackFrame from '../../../../kotlin/coroutines/jvm/internal/CoroutineStackFrame';
import StackTraceElement from '../../../../java/lang/StackTraceElement';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class StackFrameContinuation<T> implements Continuation, CoroutineStackFrame {
    public static class: Class<StackFrameContinuation<any>>;
    public constructor(param0: Continuation<any>, param1: CoroutineContext);
    public getStackTraceElement(): StackTraceElement | undefined;
    public getContext(): CoroutineContext;
    public resumeWith(param0: Object): void;
    public getCallerFrame(): CoroutineStackFrame | undefined;
}

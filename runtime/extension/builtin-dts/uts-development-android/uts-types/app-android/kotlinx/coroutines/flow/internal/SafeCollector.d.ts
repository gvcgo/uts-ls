import ContinuationImpl from '../../../../kotlin/coroutines/jvm/internal/ContinuationImpl';
import Continuation from '../../../../kotlin/coroutines/Continuation';
import CoroutineStackFrame from '../../../../kotlin/coroutines/jvm/internal/CoroutineStackFrame';
import FlowCollector from '../../../../kotlinx/coroutines/flow/FlowCollector';
import StackTraceElement from '../../../../java/lang/StackTraceElement';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import DownstreamExceptionContext from '../../../../kotlinx/coroutines/flow/internal/DownstreamExceptionContext';
import CoroutineContext from '../../../../kotlin/coroutines/CoroutineContext';
export default class SafeCollector<T> extends ContinuationImpl implements FlowCollector, CoroutineStackFrame {
    public static class: Class<SafeCollector<any>>;
    public collectContext: CoroutineContext;
    public collectContextSize: number;
    public collector: FlowCollector<any>;
    public constructor(param0: FlowCollector<any>, param1: CoroutineContext);
    public getStackTraceElement(): StackTraceElement | undefined;
    public getCallerFrame(): CoroutineStackFrame | undefined;
    public invokeSuspend(param0: Object): Object;
    public emit(param0: Object, param1: Continuation<any>): Object | undefined;
    public getContext(): CoroutineContext;
    public releaseIntercepted(): void;
}

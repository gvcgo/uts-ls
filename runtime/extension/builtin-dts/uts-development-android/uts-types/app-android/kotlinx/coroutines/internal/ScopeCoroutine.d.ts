import Continuation from '../../../kotlin/coroutines/Continuation';
import AbstractCoroutine from '../../../kotlinx/coroutines/AbstractCoroutine';
import CoroutineStackFrame from '../../../kotlin/coroutines/jvm/internal/CoroutineStackFrame';
import StackTraceElement from '../../../java/lang/StackTraceElement';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
export default class ScopeCoroutine<T> extends AbstractCoroutine implements CoroutineStackFrame {
    public static class: Class<ScopeCoroutine<any>>;
    public uCont: Continuation<any>;
    public constructor(param0: CoroutineContext, param1: Continuation<any>);
    public getStackTraceElement(): StackTraceElement | undefined;
    protected isScopedCoroutine(): boolean;
    protected afterResume(param0: Object | undefined): void;
    protected afterCompletion(param0: Object | undefined): void;
    public getCallerFrame(): CoroutineStackFrame | undefined;
}

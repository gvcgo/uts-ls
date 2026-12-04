import ThreadLocal from '../../java/lang/ThreadLocal';
import Continuation from '../../kotlin/coroutines/Continuation';
import ScopeCoroutine from '../../kotlinx/coroutines/internal/ScopeCoroutine';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default class UndispatchedCoroutine<T> extends ScopeCoroutine {
    public static class: Class<UndispatchedCoroutine<any>>;
    public constructor(param0: CoroutineContext, param1: Continuation<any>);
    protected afterResume(param0: Object | undefined): void;
    public clearThreadContext(): boolean;
    public saveThreadContext(param0: CoroutineContext, param1: Object | undefined): void;
}

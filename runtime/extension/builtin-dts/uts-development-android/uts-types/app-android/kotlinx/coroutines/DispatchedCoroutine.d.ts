import AtomicIntegerFieldUpdater from '../../java/util/concurrent/atomic/AtomicIntegerFieldUpdater';
import Continuation from '../../kotlin/coroutines/Continuation';
import ScopeCoroutine from '../../kotlinx/coroutines/internal/ScopeCoroutine';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default class DispatchedCoroutine<T> extends ScopeCoroutine {
    public static class: Class<DispatchedCoroutine<any>>;
    public constructor(param0: CoroutineContext, param1: Continuation<any>);
    protected afterResume(param0: Object | undefined): void;
    protected afterCompletion(param0: Object | undefined): void;
    public getResult(): Object | undefined;
}

import Throwable from '../../java/lang/Throwable';
import Continuation from '../../kotlin/coroutines/Continuation';
import ScopeCoroutine from '../../kotlinx/coroutines/internal/ScopeCoroutine';
import Class from '../../java/lang/Class';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default class SupervisorCoroutine<T> extends ScopeCoroutine {
    public static class: Class<SupervisorCoroutine<any>>;
    public constructor(param0: CoroutineContext, param1: Continuation<any>);
    public childCancelled(param0: Throwable): boolean;
}

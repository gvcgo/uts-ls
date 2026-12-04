import Continuation from '../../kotlin/coroutines/Continuation';
import ScopeCoroutine from '../../kotlinx/coroutines/internal/ScopeCoroutine';
import Class from '../../java/lang/Class';
import Runnable from '../../java/lang/Runnable';
export default class TimeoutCoroutine<U, T> extends ScopeCoroutine implements Runnable {
    public static class: Class<TimeoutCoroutine<any, any>>;
    public time: number;
    public constructor(param0: number, param1: Continuation<any>);
    public run(): void;
}

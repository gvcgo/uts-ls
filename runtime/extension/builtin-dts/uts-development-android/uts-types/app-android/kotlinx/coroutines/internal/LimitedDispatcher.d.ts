import Continuation from '../../../kotlin/coroutines/Continuation';
import Delay from '../../../kotlinx/coroutines/Delay';
import CoroutineDispatcher from '../../../kotlinx/coroutines/CoroutineDispatcher';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
import Runnable from '../../../java/lang/Runnable';
import Function0 from '../../../kotlin/jvm/functions/Function0';
import LockFreeTaskQueue from '../../../kotlinx/coroutines/internal/LockFreeTaskQueue';
import DisposableHandle from '../../../kotlinx/coroutines/DisposableHandle';
import CancellableContinuation from '../../../kotlinx/coroutines/CancellableContinuation';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class LimitedDispatcher extends CoroutineDispatcher implements Runnable, Delay {
    public static class: Class<LimitedDispatcher>;
    public constructor(param0: CoroutineDispatcher, param1: number);
    public delay(param0: number, param1: Continuation<any>): Object | undefined;
    public dispatch(param0: CoroutineContext, param1: Runnable): void;
    public run(): void;
    public invokeOnTimeout(param0: number, param1: Runnable, param2: CoroutineContext): DisposableHandle;
    public dispatchYield(param0: CoroutineContext, param1: Runnable): void;
    public scheduleResumeAfterDelay(param0: number, param1: CancellableContinuation<any>): void;
    public limitedParallelism(param0: number): CoroutineDispatcher;
}

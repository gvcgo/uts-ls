import Continuation from '../../kotlin/coroutines/Continuation';
import ScheduledFuture from '../../java/util/concurrent/ScheduledFuture';
import Executor from '../../java/util/concurrent/Executor';
import Delay from '../../kotlinx/coroutines/Delay';
import ExecutorCoroutineDispatcher from '../../kotlinx/coroutines/ExecutorCoroutineDispatcher';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import Runnable from '../../java/lang/Runnable';
import DisposableHandle from '../../kotlinx/coroutines/DisposableHandle';
import RejectedExecutionException from '../../java/util/concurrent/RejectedExecutionException';
import CancellableContinuation from '../../kotlinx/coroutines/CancellableContinuation';
import ScheduledExecutorService from '../../java/util/concurrent/ScheduledExecutorService';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class ExecutorCoroutineDispatcherImpl extends ExecutorCoroutineDispatcher implements Delay {
    public static class: Class<ExecutorCoroutineDispatcherImpl>;
    public constructor(param0: Executor);
    public delay(param0: number, param1: Continuation<any>): Object | undefined;
    public dispatch(param0: CoroutineContext, param1: Runnable): void;
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public close(): void;
    public invokeOnTimeout(param0: number, param1: Runnable, param2: CoroutineContext): DisposableHandle;
    public getExecutor(): Executor;
    public scheduleResumeAfterDelay(param0: number, param1: CancellableContinuation<any>): void;
    public hashCode(): number;
}

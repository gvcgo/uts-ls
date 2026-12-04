import Executor from '../../../java/util/concurrent/Executor';
import ExecutorCoroutineDispatcher from '../../../kotlinx/coroutines/ExecutorCoroutineDispatcher';
import Class from '../../../java/lang/Class';
import CoroutineDispatcher from '../../../kotlinx/coroutines/CoroutineDispatcher';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
import Runnable from '../../../java/lang/Runnable';
export default class DefaultIoScheduler extends ExecutorCoroutineDispatcher implements Executor {
    public static class: Class<DefaultIoScheduler>;
    public static INSTANCE: DefaultIoScheduler;
    public static dispatch(param0: CoroutineContext, param1: Runnable): void;
    public static toString(): string;
    public static getExecutor(): Executor;
    public static execute(param0: Runnable): void;
    public static limitedParallelism(param0: number): CoroutineDispatcher;
    public static close(): void;
    public static dispatchYield(param0: CoroutineContext, param1: Runnable): void;
}

import AtomicIntegerFieldUpdater from '../../../java/util/concurrent/atomic/AtomicIntegerFieldUpdater';
import Executor from '../../../java/util/concurrent/Executor';
import ExecutorCoroutineDispatcher from '../../../kotlinx/coroutines/ExecutorCoroutineDispatcher';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
import Runnable from '../../../java/lang/Runnable';
import TaskContext from '../../../kotlinx/coroutines/scheduling/TaskContext';
import ExperimentalCoroutineDispatcher from '../../../kotlinx/coroutines/scheduling/ExperimentalCoroutineDispatcher';
import Class from '../../../java/lang/Class';
import ConcurrentLinkedQueue from '../../../java/util/concurrent/ConcurrentLinkedQueue';
export default class LimitingDispatcher extends ExecutorCoroutineDispatcher implements TaskContext, Executor {
    public static class: Class<LimitingDispatcher>;
    public constructor(param0: ExperimentalCoroutineDispatcher, param1: number, param2: string, param3: number);
    public dispatch(param0: CoroutineContext, param1: Runnable): void;
    public toString(): string;
    public execute(param0: Runnable): void;
    public close(): void;
    public dispatchYield(param0: CoroutineContext, param1: Runnable): void;
    public getTaskMode(): number;
    public getExecutor(): Executor;
    public afterTask(): void;
}

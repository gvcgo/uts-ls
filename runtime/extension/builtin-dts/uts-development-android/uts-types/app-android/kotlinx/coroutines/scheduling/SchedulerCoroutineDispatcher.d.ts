import CoroutineScheduler from '../../../kotlinx/coroutines/scheduling/CoroutineScheduler';
import DefaultConstructorMarker from '../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Executor from '../../../java/util/concurrent/Executor';
import ExecutorCoroutineDispatcher from '../../../kotlinx/coroutines/ExecutorCoroutineDispatcher';
import Class from '../../../java/lang/Class';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
import Runnable from '../../../java/lang/Runnable';
export default class SchedulerCoroutineDispatcher extends ExecutorCoroutineDispatcher {
    public static class: Class<SchedulerCoroutineDispatcher>;
    public constructor(param0: number, param1: number, param2: number, param3: string, param4: number, param5: DefaultConstructorMarker);
    public constructor(param0: number, param1: number, param2: number, param3: string);
    public constructor();
    public dispatch(param0: CoroutineContext, param1: Runnable): void;
    public close(): void;
    public dispatchYield(param0: CoroutineContext, param1: Runnable): void;
    public getExecutor(): Executor;
}

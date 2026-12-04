import CoroutineScheduler from '../../../kotlinx/coroutines/scheduling/CoroutineScheduler';
import DefaultConstructorMarker from '../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Executor from '../../../java/util/concurrent/Executor';
import ExecutorCoroutineDispatcher from '../../../kotlinx/coroutines/ExecutorCoroutineDispatcher';
import Class from '../../../java/lang/Class';
import CoroutineDispatcher from '../../../kotlinx/coroutines/CoroutineDispatcher';
import CoroutineContext from '../../../kotlin/coroutines/CoroutineContext';
import Runnable from '../../../java/lang/Runnable';
export default class ExperimentalCoroutineDispatcher extends ExecutorCoroutineDispatcher {
    public static class: Class<ExperimentalCoroutineDispatcher>;
    public constructor(param0: number, param1: number, param2: number, param3: string, param4: number, param5: DefaultConstructorMarker);
    public constructor(param0: number, param1: number);
    public constructor(param0: number, param1: number, param2: number, param3: string);
    public constructor(param0: number, param1: number, param2: number, param3: DefaultConstructorMarker);
    public constructor(param0: number, param1: number, param2: string);
    public constructor(param0: number, param1: number, param2: string, param3: number, param4: DefaultConstructorMarker);
    public dispatch(param0: CoroutineContext, param1: Runnable): void;
    public toString(): string;
    public limited(param0: number): CoroutineDispatcher;
    public close(): void;
    public dispatchYield(param0: CoroutineContext, param1: Runnable): void;
    public blocking(param0: number): CoroutineDispatcher;
    public getExecutor(): Executor;
}

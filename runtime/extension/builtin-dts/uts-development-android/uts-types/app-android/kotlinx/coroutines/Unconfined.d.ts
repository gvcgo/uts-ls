import Class from '../../java/lang/Class';
import CoroutineDispatcher from '../../kotlinx/coroutines/CoroutineDispatcher';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import Runnable from '../../java/lang/Runnable';
export default class Unconfined extends CoroutineDispatcher {
    public static class: Class<Unconfined>;
    public static INSTANCE: Unconfined;
    public static dispatch(param0: CoroutineContext, param1: Runnable): void;
    public static toString(): string;
    public static isDispatchNeeded(param0: CoroutineContext): boolean;
    public static limitedParallelism(param0: number): CoroutineDispatcher;
}

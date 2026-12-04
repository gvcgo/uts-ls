import Executor from '../../java/util/concurrent/Executor';
import Class from '../../java/lang/Class';
import CoroutineDispatcher from '../../kotlinx/coroutines/CoroutineDispatcher';
import Runnable from '../../java/lang/Runnable';
export default class DispatcherExecutor implements Executor {
    public static class: Class<DispatcherExecutor>;
    public dispatcher: CoroutineDispatcher;
    public constructor(param0: CoroutineDispatcher);
    public toString(): string;
    public execute(param0: Runnable): void;
}

import Executor from '../../java/util/concurrent/Executor';
import Closeable from '../../java/io/Closeable';
import Class from '../../java/lang/Class';
import CoroutineDispatcher from '../../kotlinx/coroutines/CoroutineDispatcher';
import Key from '../../kotlinx/coroutines/ExecutorCoroutineDispatcher/Key';
export default class ExecutorCoroutineDispatcher extends CoroutineDispatcher implements Closeable {
    public static class: Class<ExecutorCoroutineDispatcher>;
    public static Key: Key;
    static Key: typeof Key;
    public constructor();
    public getExecutor(): Executor;
    public close(): void;
}

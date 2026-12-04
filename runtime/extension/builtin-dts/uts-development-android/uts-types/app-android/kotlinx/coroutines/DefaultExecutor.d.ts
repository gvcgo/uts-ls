import DelayedTask from '../../kotlinx/coroutines/EventLoopImplBase/DelayedTask';
import EventLoopImplBase from '../../kotlinx/coroutines/EventLoopImplBase';
import Runnable from '../../java/lang/Runnable';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
import DisposableHandle from '../../kotlinx/coroutines/DisposableHandle';
import Thread from '../../java/lang/Thread';
import Class from '../../java/lang/Class';
export default class DefaultExecutor extends EventLoopImplBase implements Runnable {
    public static class: Class<DefaultExecutor>;
    public static INSTANCE: DefaultExecutor;
    public static THREAD_NAME: string;
    protected static getThread(): Thread;
    public static enqueue(param0: Runnable): void;
    protected static reschedule(param0: number, param1: DelayedTask): void;
    public static run(): void;
    public static shutdownForTests(param0: number): void;
    public static invokeOnTimeout(param0: number, param1: Runnable, param2: CoroutineContext): DisposableHandle;
    public static shutdown(): void;
}

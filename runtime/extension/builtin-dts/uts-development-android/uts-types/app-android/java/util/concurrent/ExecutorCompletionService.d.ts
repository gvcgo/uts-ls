import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Future from '../../../java/util/concurrent/Future';
import Executor from '../../../java/util/concurrent/Executor';
import Callable from '../../../java/util/concurrent/Callable';
import BlockingQueue from '../../../java/util/concurrent/BlockingQueue';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
import CompletionService from '../../../java/util/concurrent/CompletionService';
export default class ExecutorCompletionService<V> implements CompletionService {
    public static class: Class<ExecutorCompletionService<any>>;
    public constructor(param0: Executor, param1: BlockingQueue<any>);
    public constructor(param0: Executor);
    public submit(param0: Callable<any>): Future<any>;
    public poll(): Future<any>;
    public poll(param0: number, param1: TimeUnit): Future<any>;
    public take(): Future<any>;
    public submit(param0: Runnable, param1: Object): Future<any>;
}

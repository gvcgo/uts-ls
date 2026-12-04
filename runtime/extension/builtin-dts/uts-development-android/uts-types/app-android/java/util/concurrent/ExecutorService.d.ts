import Executor from '../../../java/util/concurrent/Executor';
import Collection from '../../../java/util/Collection';
import Callable from '../../../java/util/concurrent/Callable';
import Runnable from '../../../java/lang/Runnable';
import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Future from '../../../java/util/concurrent/Future';
import List from '../../../java/util/List';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface ExecutorService extends Executor {
    submit<T>(param0: Callable<any>): Future<any>;
    shutdownNow(): List<any>;
    invokeAll<T>(param0: Collection<any>, param1: number, param2: TimeUnit): List<any>;
    invokeAny<T>(param0: Collection<any>, param1: number, param2: TimeUnit): Object;
    awaitTermination(param0: number, param1: TimeUnit): boolean;
    isShutdown(): boolean;
    invokeAny<T>(param0: Collection<any>): Object;
    isTerminated(): boolean;
    shutdown(): void;
    submit(param0: Runnable): Future<any>;
    submit<T>(param0: Runnable, param1: Object): Future<any>;
    invokeAll<T>(param0: Collection<any>): List<any>;
}

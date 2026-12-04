import RunnableFuture from '../../../java/util/concurrent/RunnableFuture';
import Collection from '../../../java/util/Collection';
import Callable from '../../../java/util/concurrent/Callable';
import Runnable from '../../../java/lang/Runnable';
import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Future from '../../../java/util/concurrent/Future';
import List from '../../../java/util/List';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ExecutorService from '../../../java/util/concurrent/ExecutorService';
export default class AbstractExecutorService implements ExecutorService {
    public static class: Class<AbstractExecutorService>;
    public constructor();
    public submit<T>(param0: Callable<any>): Future<any>;
    protected newTaskFor<T>(param0: Runnable, param1: Object): RunnableFuture<any>;
    public invokeAll<T>(param0: Collection<any>, param1: number, param2: TimeUnit): List<any>;
    protected newTaskFor<T>(param0: Callable<any>): RunnableFuture<any>;
    public invokeAny<T>(param0: Collection<any>, param1: number, param2: TimeUnit): Object;
    public invokeAny<T>(param0: Collection<any>): Object;
    public submit(param0: Runnable): Future<any>;
    public submit<T>(param0: Runnable, param1: Object): Future<any>;
    public invokeAll<T>(param0: Collection<any>): List<any>;
}

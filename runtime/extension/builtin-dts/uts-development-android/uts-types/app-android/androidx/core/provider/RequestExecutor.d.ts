import Consumer from '../../../androidx/core/util/Consumer';
import ThreadPoolExecutor from '../../../java/util/concurrent/ThreadPoolExecutor';
import Executor from '../../../java/util/concurrent/Executor';
import Handler from '../../../android/os/Handler';
import Callable from '../../../java/util/concurrent/Callable';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ExecutorService from '../../../java/util/concurrent/ExecutorService';
export default class RequestExecutor {
    public static class: Class<RequestExecutor>;
    public static createDefaultExecutor(param0: string, param1: number, param2: number): ThreadPoolExecutor;
    public static createHandlerExecutor(param0: Handler): Executor;
    public static execute<T>(param0: Executor, param1: Callable<any>, param2: Consumer<any, any>): void;
    public static submit<T>(param0: ExecutorService, param1: Callable<any>, param2: number): Object;
}

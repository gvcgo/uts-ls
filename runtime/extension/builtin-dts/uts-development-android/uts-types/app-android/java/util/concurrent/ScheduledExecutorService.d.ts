import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import ScheduledFuture from '../../../java/util/concurrent/ScheduledFuture';
import Callable from '../../../java/util/concurrent/Callable';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
import ExecutorService from '../../../java/util/concurrent/ExecutorService';
export default interface ScheduledExecutorService extends ExecutorService {
    scheduleWithFixedDelay(param0: Runnable, param1: number, param2: number, param3: TimeUnit): ScheduledFuture<any>;
    scheduleAtFixedRate(param0: Runnable, param1: number, param2: number, param3: TimeUnit): ScheduledFuture<any>;
    schedule(param0: Runnable, param1: number, param2: TimeUnit): ScheduledFuture<any>;
    schedule<V>(param0: Callable<any>, param1: number, param2: TimeUnit): ScheduledFuture<any>;
}

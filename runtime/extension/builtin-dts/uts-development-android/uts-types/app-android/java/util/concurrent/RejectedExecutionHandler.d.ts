import ThreadPoolExecutor from '../../../java/util/concurrent/ThreadPoolExecutor';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default interface RejectedExecutionHandler {
    rejectedExecution(param0: Runnable, param1: ThreadPoolExecutor): void;
}

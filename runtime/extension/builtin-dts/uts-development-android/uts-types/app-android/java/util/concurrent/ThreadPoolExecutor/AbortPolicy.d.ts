import ThreadPoolExecutor from '../../../../java/util/concurrent/ThreadPoolExecutor';
import RejectedExecutionHandler from '../../../../java/util/concurrent/RejectedExecutionHandler';
import Class from '../../../../java/lang/Class';
import Runnable from '../../../../java/lang/Runnable';
export default class AbortPolicy implements RejectedExecutionHandler {
    public static class: Class<AbortPolicy>;
    public constructor();
    public rejectedExecution(param0: Runnable, param1: ThreadPoolExecutor): void;
}

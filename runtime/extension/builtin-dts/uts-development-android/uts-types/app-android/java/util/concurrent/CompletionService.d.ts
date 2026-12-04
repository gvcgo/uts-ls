import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Future from '../../../java/util/concurrent/Future';
import Callable from '../../../java/util/concurrent/Callable';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default interface CompletionService<V> {
    submit(param0: Callable<any>): Future<any>;
    poll(): Future<any>;
    poll(param0: number, param1: TimeUnit): Future<any>;
    take(): Future<any>;
    submit(param0: Runnable, param1: Object): Future<any>;
}

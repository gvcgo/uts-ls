import Throwable from '../../../java/lang/Throwable';
import Thread from '../../../java/lang/Thread';
import Class from '../../../java/lang/Class';
export default interface UncaughtExceptionHandler {
    uncaughtException(param0: Thread, param1: Throwable): void;
}

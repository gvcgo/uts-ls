import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
export default interface CopyableThrowable<T> {
    createCopy(): Throwable | undefined;
}

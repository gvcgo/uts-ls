import Throwable from '../../../../java/lang/Throwable';
import CancellationException from '../../../../java/util/concurrent/CancellationException';
import Class from '../../../../java/lang/Class';
export default class ChildCancelledException extends CancellationException {
    public static class: Class<ChildCancelledException>;
    public constructor();
    public fillInStackTrace(): Throwable;
}

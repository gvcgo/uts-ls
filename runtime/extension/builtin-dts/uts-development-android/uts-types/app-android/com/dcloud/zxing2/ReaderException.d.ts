import Throwable from '../../../java/lang/Throwable';
import StackTraceElement from '../../../java/lang/StackTraceElement';
import Class from '../../../java/lang/Class';
import Exception from '../../../java/lang/Exception';
export default class ReaderException extends Exception {
    public static class: Class<ReaderException>;
    protected static NO_TRACE: StackTraceElement[];
    protected static isStackTrace: boolean;
    public constructor();
    public constructor(param0: Throwable);
    public fillInStackTrace(): Throwable;
}

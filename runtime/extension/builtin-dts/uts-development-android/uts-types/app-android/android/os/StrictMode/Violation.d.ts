import Throwable from '../../../java/lang/Throwable';
import StackTraceElement from '../../../java/lang/StackTraceElement';
import Class from '../../../java/lang/Class';
export default class Violation extends Throwable {
    public static class: Class<Violation>;
    public constructor();
    public setStackTrace(param0: StackTraceElement[]): void;
    public initCause(param0: Throwable): Throwable;
    public fillInStackTrace(): Throwable;
    public hashCode(): number;
}

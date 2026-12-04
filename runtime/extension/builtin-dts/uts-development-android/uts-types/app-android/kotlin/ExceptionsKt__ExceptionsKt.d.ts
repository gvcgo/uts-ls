import Throwable from '../java/lang/Throwable';
import PrintWriter from '../java/io/PrintWriter';
import PrintStream from '../java/io/PrintStream';
import List from '../java/util/List';
import StackTraceElement from '../java/lang/StackTraceElement';
import Class from '../java/lang/Class';
export default class ExceptionsKt__ExceptionsKt {
    public static class: Class<ExceptionsKt__ExceptionsKt>;
    public constructor();
    public static getStackTrace(param0: Throwable): StackTraceElement[];
    public static stackTraceToString(param0: Throwable): string;
    public static addSuppressed(param0: Throwable, param1: Throwable): void;
    public static getSuppressedExceptions(param0: Throwable): List<any>;
}

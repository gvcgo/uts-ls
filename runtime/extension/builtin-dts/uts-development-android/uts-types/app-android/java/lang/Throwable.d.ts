import PrintStream from '../../java/io/PrintStream';
import PrintWriter from '../../java/io/PrintWriter';
import StackTraceElement from '../../java/lang/StackTraceElement';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class Throwable implements Serializable {
    public static class: Class<Throwable>;
    public constructor(param0: string, param1: Throwable);
    protected constructor(param0: string, param1: Throwable, param2: boolean, param3: boolean);
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public toString(): string;
    public getLocalizedMessage(): string;
    public addSuppressed(param0: Throwable): void;
    public setStackTrace(param0: StackTraceElement[]): void;
    public getStackTrace(): StackTraceElement[];
    public getMessage(): string;
    public printStackTrace(param0: PrintStream): void;
    public printStackTrace(param0: PrintWriter): void;
    public initCause(param0: Throwable): Throwable;
    public getCause(): Throwable;
    public fillInStackTrace(): Throwable;
    public getSuppressed(): Throwable[];
    public printStackTrace(): void;
}

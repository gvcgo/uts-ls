import Throwable from '../../../java/lang/Throwable';
import PrintStream from '../../../java/io/PrintStream';
import PrintWriter from '../../../java/io/PrintWriter';
import SourceLocator from '../../../javax/xml/transform/SourceLocator';
import Class from '../../../java/lang/Class';
import Exception from '../../../java/lang/Exception';
export default class TransformerException extends Exception {
    public static class: Class<TransformerException>;
    public constructor(param0: string, param1: Throwable);
    public constructor(param0: string, param1: SourceLocator, param2: Throwable);
    public constructor(param0: string);
    public constructor(param0: string, param1: SourceLocator);
    public constructor(param0: Throwable);
    public getLocator(): SourceLocator;
    public getException(): Throwable;
    public getLocationAsString(): string;
    public printStackTrace(param0: PrintStream): void;
    public printStackTrace(param0: PrintWriter): void;
    public initCause(param0: Throwable): Throwable;
    public getCause(): Throwable;
    public setLocator(param0: SourceLocator): void;
    public printStackTrace(): void;
    public getMessageAndLocation(): string;
}

import PrintWriter from '../../../java/io/PrintWriter';
import Throwable from '../../../java/lang/Throwable';
import PrintStream from '../../../java/io/PrintStream';
import Class from '../../../java/lang/Class';
import Exception from '../../../java/lang/Exception';
export default class DatatypeConfigurationException extends Exception {
    public static class: Class<DatatypeConfigurationException>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
    public printStackTrace(param0: PrintWriter): void;
    public printStackTrace(): void;
    public printStackTrace(param0: PrintStream): void;
}

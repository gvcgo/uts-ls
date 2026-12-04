import Throwable from '../../java/lang/Throwable';
import ObjectStreamException from '../../java/io/ObjectStreamException';
import Class from '../../java/lang/Class';
import Exception from '../../java/lang/Exception';
export default class WriteAbortedException extends ObjectStreamException {
    public static class: Class<WriteAbortedException>;
    public detail: Exception;
    public constructor(param0: string, param1: Exception);
    public getCause(): Throwable;
    public getMessage(): string;
}

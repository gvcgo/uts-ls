import Throwable from '../../../java/lang/Throwable';
import Class from '../../../java/lang/Class';
import RuntimeException from '../../../java/lang/RuntimeException';
export default class UndeclaredThrowableException extends RuntimeException {
    public static class: Class<UndeclaredThrowableException>;
    public constructor(param0: Throwable);
    public constructor(param0: Throwable, param1: string);
    public getCause(): Throwable;
    public getUndeclaredThrowable(): Throwable;
}

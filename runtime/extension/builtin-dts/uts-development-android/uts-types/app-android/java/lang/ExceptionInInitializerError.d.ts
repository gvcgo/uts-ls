import Throwable from '../../java/lang/Throwable';
import LinkageError from '../../java/lang/LinkageError';
import Class from '../../java/lang/Class';
export default class ExceptionInInitializerError extends LinkageError {
    public static class: Class<ExceptionInInitializerError>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public getCause(): Throwable;
    public getException(): Throwable;
}

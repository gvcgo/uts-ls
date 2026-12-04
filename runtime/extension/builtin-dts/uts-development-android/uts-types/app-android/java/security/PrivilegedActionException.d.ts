import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
import Exception from '../../java/lang/Exception';
export default class PrivilegedActionException extends Exception {
    public static class: Class<PrivilegedActionException>;
    public constructor(param0: Exception);
    public toString(): string;
    public getException(): Exception;
    public getCause(): Throwable;
}

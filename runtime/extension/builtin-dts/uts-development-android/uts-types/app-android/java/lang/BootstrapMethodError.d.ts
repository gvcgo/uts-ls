import Throwable from '../../java/lang/Throwable';
import LinkageError from '../../java/lang/LinkageError';
import Class from '../../java/lang/Class';
export default class BootstrapMethodError extends LinkageError {
    public static class: Class<BootstrapMethodError>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: Throwable);
    public constructor(param0: string, param1: Throwable);
}

import IncompatibleClassChangeError from '../../java/lang/IncompatibleClassChangeError';
import Class from '../../java/lang/Class';
export default class InstantiationError extends IncompatibleClassChangeError {
    public static class: Class<InstantiationError>;
    public constructor();
    public constructor(param0: string);
}

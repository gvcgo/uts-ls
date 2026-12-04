import LinkageError from '../../java/lang/LinkageError';
import Class from '../../java/lang/Class';
export default class IncompatibleClassChangeError extends LinkageError {
    public static class: Class<IncompatibleClassChangeError>;
    public constructor();
    public constructor(param0: string);
}

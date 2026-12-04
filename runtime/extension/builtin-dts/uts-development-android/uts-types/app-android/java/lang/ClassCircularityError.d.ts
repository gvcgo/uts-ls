import LinkageError from '../../java/lang/LinkageError';
import Class from '../../java/lang/Class';
export default class ClassCircularityError extends LinkageError {
    public static class: Class<ClassCircularityError>;
    public constructor();
    public constructor(param0: string);
}

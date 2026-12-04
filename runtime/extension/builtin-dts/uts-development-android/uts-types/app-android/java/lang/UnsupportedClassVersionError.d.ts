import Class from '../../java/lang/Class';
import ClassFormatError from '../../java/lang/ClassFormatError';
export default class UnsupportedClassVersionError extends ClassFormatError {
    public static class: Class<UnsupportedClassVersionError>;
    public constructor();
    public constructor(param0: string);
}

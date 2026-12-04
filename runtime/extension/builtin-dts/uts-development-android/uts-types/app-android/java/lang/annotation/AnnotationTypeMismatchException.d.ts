import Class from '../../../java/lang/Class';
import RuntimeException from '../../../java/lang/RuntimeException';
import Method from '../../../java/lang/reflect/Method';
export default class AnnotationTypeMismatchException extends RuntimeException {
    public static class: Class<AnnotationTypeMismatchException>;
    public constructor(param0: Method, param1: string);
    public foundType(): string;
    public element(): Method;
}

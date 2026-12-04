import Class from '../../../java/lang/Class';
import RuntimeException from '../../../java/lang/RuntimeException';
export default class IncompleteAnnotationException extends RuntimeException {
    public static class: Class<IncompleteAnnotationException>;
    public constructor(param0: Class<any>, param1: string);
    public annotationType(): Class<any>;
    public elementName(): string;
}

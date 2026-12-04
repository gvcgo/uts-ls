import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
import RuntimeException from '../../java/lang/RuntimeException';
export default class TypeNotPresentException extends RuntimeException {
    public static class: Class<TypeNotPresentException>;
    public constructor(param0: string, param1: Throwable);
    public typeName(): string;
}

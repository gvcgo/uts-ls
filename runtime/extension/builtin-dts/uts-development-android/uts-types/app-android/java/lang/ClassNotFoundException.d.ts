import Throwable from '../../java/lang/Throwable';
import Class from '../../java/lang/Class';
import ReflectiveOperationException from '../../java/lang/ReflectiveOperationException';
export default class ClassNotFoundException extends ReflectiveOperationException {
    public static class: Class<ClassNotFoundException>;
    public constructor();
    public constructor(param0: string);
    public constructor(param0: string, param1: Throwable);
    public getCause(): Throwable;
    public getException(): Throwable;
}

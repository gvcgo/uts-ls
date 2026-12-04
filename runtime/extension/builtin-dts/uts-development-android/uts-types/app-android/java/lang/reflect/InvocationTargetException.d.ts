import Throwable from '../../../java/lang/Throwable';
import Class from '../../../java/lang/Class';
import ReflectiveOperationException from '../../../java/lang/ReflectiveOperationException';
export default class InvocationTargetException extends ReflectiveOperationException {
    public static class: Class<InvocationTargetException>;
    protected constructor();
    public constructor(param0: Throwable);
    public constructor(param0: Throwable, param1: string);
    public getCause(): Throwable;
    public getTargetException(): Throwable;
}

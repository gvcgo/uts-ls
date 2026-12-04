import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import InvocationHandler from '../../../../../java/lang/reflect/InvocationHandler';
import Method from '../../../../../java/lang/reflect/Method';
export default class InterceptionHandler<T> implements InvocationHandler {
    public static class: Class<InterceptionHandler<any>>;
    public constructor();
    public invoke(param0: Object, param1: Method, param2: Object[]): Object;
    public setDelegate(param0: Object): void;
    protected delegate(): Object;
}

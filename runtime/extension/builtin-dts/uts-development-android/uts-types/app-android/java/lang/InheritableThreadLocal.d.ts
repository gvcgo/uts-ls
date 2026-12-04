import ThreadLocal from '../../java/lang/ThreadLocal';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class InheritableThreadLocal<T> extends ThreadLocal {
    public static class: Class<InheritableThreadLocal<any>>;
    public constructor();
    protected childValue(param0: Object): Object;
}

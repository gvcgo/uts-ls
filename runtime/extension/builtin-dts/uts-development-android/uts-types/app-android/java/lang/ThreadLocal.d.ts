import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Supplier from '../../java/util/function/Supplier';
export default class ThreadLocal<T> {
    public static class: Class<ThreadLocal<any>>;
    public constructor();
    protected initialValue(): Object;
    public remove(): void;
    public set(param0: Object): void;
    public get(): Object;
    public static withInitial<S>(param0: Supplier<any>): ThreadLocal<any>;
}

import Class from '../../../../java/lang/Class';
import Object from '../../../../java/lang/Object';
export default class UnsafeAllocator {
    public static class: Class<UnsafeAllocator>;
    public constructor();
    public newInstance<T>(param0: Class<any>): Object;
    public static assertInstantiable(param0: Class<any>): void;
    public static create(): UnsafeAllocator;
}

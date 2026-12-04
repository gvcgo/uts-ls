import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import WeakReference from '../../../../java/lang/ref/WeakReference';
import ReferenceQueue from '../../../../java/lang/ref/ReferenceQueue';
export default class HashedWeakRef<T> extends WeakReference {
    public static class: Class<HashedWeakRef<any>>;
    public hash: number;
    public constructor(param0: Object, param1: ReferenceQueue<any> | undefined);
}

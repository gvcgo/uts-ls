import Reference from '../../../java/lang/ref/Reference';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ReferenceQueue from '../../../java/lang/ref/ReferenceQueue';
export default class WeakReference<T> extends Reference {
    public static class: Class<WeakReference<any>>;
    public constructor(param0: Object, param1: ReferenceQueue<any>);
    public constructor(param0: Object);
}

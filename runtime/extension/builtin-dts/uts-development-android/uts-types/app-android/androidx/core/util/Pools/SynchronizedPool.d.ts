import SimplePool from '../../../../androidx/core/util/Pools/SimplePool';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class SynchronizedPool<T, T> extends SimplePool {
    public static class: Class<SynchronizedPool<any, any>>;
    public constructor(param0: number);
    public acquire(): Object;
    public release(param0: Object): boolean;
}

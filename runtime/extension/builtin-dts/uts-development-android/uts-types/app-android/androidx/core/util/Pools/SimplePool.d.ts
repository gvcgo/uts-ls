import Pool from '../../../../androidx/core/util/Pools/Pool';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class SimplePool<T, T> implements Pool {
    public static class: Class<SimplePool<any, any>>;
    public constructor(param0: number);
    public acquire(): Object;
    public release(param0: Object): boolean;
}

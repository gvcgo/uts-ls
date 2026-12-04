import Entry from '../../../../com/alibaba/fastjson/util/IdentityHashMap/Entry';
import Class from '../../../../java/lang/Class';
import Object from '../../../../java/lang/Object';
export default class IdentityHashMap<K, V> {
    public static class: Class<IdentityHashMap<any, any>>;
    public static DEFAULT_SIZE: number;
    static Entry: typeof Entry;
    public constructor(param0: number);
    public constructor();
    public findClass(param0: string): Class<any>;
    public get(param0: Object): Object;
    public put(param0: Object, param1: Object): boolean;
    public size(): number;
    public clear(): void;
}

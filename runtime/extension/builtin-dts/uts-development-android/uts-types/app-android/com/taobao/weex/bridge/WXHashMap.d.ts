import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import HashMap from '../../../../java/util/HashMap';
import Stack from '../../../../java/util/Stack';
export default class WXHashMap<K, V> extends HashMap {
    public static class: Class<WXHashMap<any, any>>;
    public constructor();
    public setStackTopInstance(param0: string): void;
    public removeFromMapAndStack(param0: Object): Object;
    public put(param0: Object, param1: Object): Object;
    public remove(param0: Object, param1: Object): boolean;
    public getStackTopInstanceId(): string;
    public getInstanceStack(): Stack<any>;
    public remove(param0: Object): Object;
    public getTag(): string;
    public setTag(param0: string): void;
}

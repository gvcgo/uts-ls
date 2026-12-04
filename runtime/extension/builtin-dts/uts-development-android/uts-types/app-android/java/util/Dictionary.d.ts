import Enumeration from '../../java/util/Enumeration';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class Dictionary<K, V> {
    public static class: Class<Dictionary<any, any>>;
    public constructor();
    public get(param0: Object): Object;
    public size(): number;
    public remove(param0: Object): Object;
    public isEmpty(): boolean;
    public keys(): Enumeration<any>;
    public elements(): Enumeration<any>;
    public put(param0: Object, param1: Object): Object;
}

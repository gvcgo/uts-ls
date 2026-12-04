import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Comparator from '../../../java/util/Comparator';
export default interface Entry<K, V> {
    setValue(param0: Object): Object;
    getValue(): Object;
    equals(param0: Object): boolean;
    getKey(): Object;
    hashCode(): number;
    static comparingByKey<K, V>(): Comparator<any>;
    static comparingByValue<K, V>(param0: Comparator<any>): Comparator<any>;
    static comparingByKey<K, V>(param0: Comparator<any>): Comparator<any>;
    static comparingByValue<K, V>(): Comparator<any>;
}

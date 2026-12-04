import Entry from '../../../java/util/Map/Entry';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Serializable from '../../../java/io/Serializable';
export default class SimpleEntry<K, V> implements Entry, Serializable {
    public static class: Class<SimpleEntry<any, any>>;
    public constructor(param0: Object, param1: Object);
    public constructor(param0: Entry<any, any>);
    public toString(): string;
    public setValue(param0: Object): Object;
    public getValue(): Object;
    public equals(param0: Object): boolean;
    public getKey(): Object;
    public hashCode(): number;
}

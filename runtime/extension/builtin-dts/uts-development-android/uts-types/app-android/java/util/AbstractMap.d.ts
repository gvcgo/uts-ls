import Collection from '../../java/util/Collection';
import Map from '../../java/util/Map';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import SimpleImmutableEntry from '../../java/util/AbstractMap/SimpleImmutableEntry';
import SimpleEntry from '../../java/util/AbstractMap/SimpleEntry';
export default class AbstractMap<K, V> implements Map {
    public static class: Class<AbstractMap<any, any>>;
    static SimpleEntry: typeof SimpleEntry;
    static SimpleImmutableEntry: typeof SimpleImmutableEntry;
    protected constructor();
    public get(param0: Object): Object;
    public toString(): string;
    public containsValue(param0: Object): boolean;
    public equals(param0: Object): boolean;
    public isEmpty(): boolean;
    public values(): Collection<any>;
    public put(param0: Object, param1: Object): Object;
    public putAll(param0: Map<any, any>): void;
    public keySet(): Set<any>;
    public size(): number;
    public containsKey(param0: Object): boolean;
    public remove(param0: Object): Object;
    protected clone(): Object;
    public clear(): void;
    public entrySet(): Set<any>;
    public hashCode(): number;
}

import BiFunction from '../../java/util/function/BiFunction';
import Collection from '../../java/util/Collection';
import Set from '../../java/util/Set';
import HashMap from '../../java/util/HashMap';
import Map from '../../java/util/Map';
import Entry from '../../java/util/Map/Entry';
import BiConsumer from '../../java/util/function/BiConsumer';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class LinkedHashMap<K, V> extends HashMap implements Map {
    public static class: Class<LinkedHashMap<any, any>>;
    public constructor(param0: number);
    public constructor(param0: number, param1: number);
    public constructor(param0: Map<any, any>);
    public constructor();
    public constructor(param0: number, param1: number, param2: boolean);
    public get(param0: Object): Object;
    public containsValue(param0: Object): boolean;
    public replaceAll(param0: BiFunction<any, any, any>): void;
    public getOrDefault(param0: Object, param1: Object): Object;
    public values(): Collection<any>;
    protected removeEldestEntry(param0: Entry<any, any>): boolean;
    public keySet(): Set<any>;
    public forEach(param0: BiConsumer<any, any>): void;
    public clear(): void;
    public entrySet(): Set<any>;
}

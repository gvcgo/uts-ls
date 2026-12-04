import AbstractMap from '../../java/util/AbstractMap';
import BiFunction from '../../java/util/function/BiFunction';
import Collection from '../../java/util/Collection';
import Map from '../../java/util/Map';
import BiConsumer from '../../java/util/function/BiConsumer';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class WeakHashMap<K, V> extends AbstractMap implements Map {
    public static class: Class<WeakHashMap<any, any>>;
    public constructor(param0: number);
    public constructor(param0: number, param1: number);
    public constructor(param0: Map<any, any>);
    public constructor();
    public get(param0: Object): Object;
    public containsValue(param0: Object): boolean;
    public replaceAll(param0: BiFunction<any, any, any>): void;
    public isEmpty(): boolean;
    public values(): Collection<any>;
    public put(param0: Object, param1: Object): Object;
    public putAll(param0: Map<any, any>): void;
    public keySet(): Set<any>;
    public forEach(param0: BiConsumer<any, any>): void;
    public size(): number;
    public containsKey(param0: Object): boolean;
    public remove(param0: Object): Object;
    public clear(): void;
    public entrySet(): Set<any>;
}

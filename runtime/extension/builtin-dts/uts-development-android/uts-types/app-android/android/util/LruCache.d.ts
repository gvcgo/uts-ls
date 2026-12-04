import Map from '../../java/util/Map';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class LruCache<K, V> {
    public static class: Class<LruCache<any, any>>;
    public constructor(param0: number);
    public get(param0: Object): Object;
    public toString(): string;
    public evictionCount(): number;
    public trimToSize(param0: number): void;
    protected sizeOf(param0: Object, param1: Object): number;
    public createCount(): number;
    public evictAll(): void;
    public hitCount(): number;
    public maxSize(): number;
    protected entryRemoved(param0: boolean, param1: Object, param2: Object, param3: Object): void;
    protected create(param0: Object): Object;
    public put(param0: Object, param1: Object): Object;
    public putCount(): number;
    public resize(param0: number): void;
    public size(): number;
    public remove(param0: Object): Object;
    public snapshot(): Map<any, any>;
    public missCount(): number;
}

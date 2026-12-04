import AtomicIntegerFieldUpdater from '../../../../java/util/concurrent/atomic/AtomicIntegerFieldUpdater';
import DefaultConstructorMarker from '../../../../kotlin/jvm/internal/DefaultConstructorMarker';
import Set from '../../../../java/util/Set';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import HashedWeakRef from '../../../../kotlinx/coroutines/debug/internal/HashedWeakRef';
import AbstractMutableMap from '../../../../kotlin/collections/AbstractMutableMap';
import ReferenceQueue from '../../../../java/lang/ref/ReferenceQueue';
export default class ConcurrentWeakMap<K, V> extends AbstractMutableMap {
    public static class: Class<ConcurrentWeakMap<any, any>>;
    public core: Object;
    public constructor();
    public constructor(param0: boolean);
    public constructor(param0: boolean, param1: number, param2: DefaultConstructorMarker);
    public get(param0: Object | undefined): Object | undefined;
    public getKeys(): Set<any>;
    public runWeakRefQueueCleaningLoopUntilInterrupted(): void;
    public put(param0: Object, param1: Object): Object | undefined;
    public getEntries(): Set<any>;
    public getSize(): number;
    public remove(param0: Object | undefined): Object | undefined;
    public clear(): void;
}

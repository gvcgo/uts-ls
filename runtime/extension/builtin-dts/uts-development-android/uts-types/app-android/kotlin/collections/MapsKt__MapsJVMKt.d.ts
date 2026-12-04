import Properties from '../../java/util/Properties';
import Pair from '../../kotlin/Pair';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Function0 from '../../kotlin/jvm/functions/Function0';
import MapsKt__MapWithDefaultKt from '../../kotlin/collections/MapsKt__MapWithDefaultKt';
import ConcurrentMap from '../../java/util/concurrent/ConcurrentMap';
import Map from '../../java/util/Map';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Comparator from '../../java/util/Comparator';
import SortedMap from '../../java/util/SortedMap';
export default class MapsKt__MapsJVMKt extends MapsKt__MapWithDefaultKt {
    public static class: Class<MapsKt__MapsJVMKt>;
    public constructor();
    public static getOrPut<K, V>(param0: ConcurrentMap<any, any>, param1: Object, param2: Function0<any>): Object;
    public static build<K, V>(param0: Map<any, any>): Map<any, any>;
    public static createMapBuilder<K, V>(): Map<any, any>;
    public static toSortedMap<K, V>(param0: Map<any, any>, param1: Comparator<any>): SortedMap<any, any>;
    public static toSingletonMap<K, V>(param0: Map<any, any>): Map<any, any>;
    public static mapCapacity(param0: number): number;
    public static mapOf<K, V>(param0: Pair<any, any>): Map<any, any>;
    public static sortedMapOf<K, V>(param0: Pair<any, any>[]): SortedMap<any, any>;
    public static toSortedMap<K, V>(param0: Map<any, any>): SortedMap<any, any>;
    public static sortedMapOf<K, V>(param0: Comparator<any>, param1: Pair<any, any>[]): SortedMap<any, any>;
    public static createMapBuilder<K, V>(param0: number): Map<any, any>;
}

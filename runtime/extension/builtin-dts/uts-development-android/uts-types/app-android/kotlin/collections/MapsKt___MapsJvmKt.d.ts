import Map from '../../java/util/Map';
import Entry from '../../java/util/Map/Entry';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
import MapsKt__MapsKt from '../../kotlin/collections/MapsKt__MapsKt';
import Comparator from '../../java/util/Comparator';
export default class MapsKt___MapsJvmKt extends MapsKt__MapsKt {
    public static class: Class<MapsKt___MapsJvmKt>;
    public constructor();
    public static minWith(param0: Map<any, any>, param1: Comparator<any>): Entry<any, any>;
    public static minBy<K, V, R>(param0: Map<any, any>, param1: Function1<any>): Entry<any, any>;
}

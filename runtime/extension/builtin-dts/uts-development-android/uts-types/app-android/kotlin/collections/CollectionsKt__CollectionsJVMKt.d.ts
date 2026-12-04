import Enumeration from '../../java/util/Enumeration';
import Collection from '../../java/util/Collection';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Random from '../../java/util/Random';
import Iterable from '../../java/lang/Iterable';
import List from '../../java/util/List';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class CollectionsKt__CollectionsJVMKt {
    public static class: Class<CollectionsKt__CollectionsJVMKt>;
    public constructor();
    public static copyToArrayOfAny<T>(param0: Object[], param1: boolean): Object[];
    public static shuffled<T>(param0: Iterable<any>): List<any>;
    public static createListBuilder<E>(param0: number): List<any>;
    public static listOf<T>(param0: Object): List<any>;
    public static shuffled<T>(param0: Iterable<any>, param1: Random): List<any>;
    public static createListBuilder<E>(): List<any>;
    public static build<E>(param0: List<any>): List<any>;
}

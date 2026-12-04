import CollectionsKt__CollectionsKt from '../../kotlin/collections/CollectionsKt__CollectionsKt';
import List from '../../java/util/List';
import Pair from '../../kotlin/Pair';
import Class from '../../java/lang/Class';
import Function0 from '../../kotlin/jvm/functions/Function0';
import Integer from '../../java/lang/Integer';
import Iterable from '../../java/lang/Iterable';
export default class CollectionsKt__IterablesKt extends CollectionsKt__CollectionsKt {
    public static class: Class<CollectionsKt__IterablesKt>;
    public constructor();
    public static unzip<T, R>(param0: Iterable<any>): Pair<any, any>;
    public static collectionSizeOrDefault<T>(param0: Iterable<any>, param1: number): number;
    public static collectionSizeOrNull<T>(param0: Iterable<any>): Integer | undefined;
    public static flatten<T>(param0: Iterable<any>): List<any>;
}

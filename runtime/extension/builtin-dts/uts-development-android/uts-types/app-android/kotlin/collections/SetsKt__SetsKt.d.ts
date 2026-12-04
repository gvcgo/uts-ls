import HashSet from '../../java/util/HashSet';
import SetsKt__SetsJVMKt from '../../kotlin/collections/SetsKt__SetsJVMKt';
import Set from '../../java/util/Set';
import Object from '../../java/lang/Object';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
import LinkedHashSet from '../../java/util/LinkedHashSet';
export default class SetsKt__SetsKt extends SetsKt__SetsJVMKt {
    public static class: Class<SetsKt__SetsKt>;
    public constructor();
    public static setOfNotNull<T>(param0: Object | undefined): Set<any>;
    public static mutableSetOf<T>(param0: Object[]): Set<any>;
    public static emptySet<T>(): Set<any>;
    public static linkedSetOf<T>(param0: Object[]): LinkedHashSet<any>;
    public static setOfNotNull<T>(param0: Object[]): Set<any>;
    public static optimizeReadOnlySet<T>(param0: Set<any>): Set<any>;
    public static setOf<T>(param0: Object[]): Set<any>;
    public static hashSetOf<T>(param0: Object[]): HashSet<any>;
}

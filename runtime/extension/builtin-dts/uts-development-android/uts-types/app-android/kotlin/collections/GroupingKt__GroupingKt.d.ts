import GroupingKt__GroupingJVMKt from '../../kotlin/collections/GroupingKt__GroupingJVMKt';
import Grouping from '../../kotlin/collections/Grouping';
import Map from '../../java/util/Map';
import Function3 from '../../kotlin/jvm/functions/Function3';
import Function4 from '../../kotlin/jvm/functions/Function4';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
export default class GroupingKt__GroupingKt extends GroupingKt__GroupingJVMKt {
    public static class: Class<GroupingKt__GroupingKt>;
    public constructor();
    public static eachCountTo<T, K, M>(param0: Grouping<any, any>, param1: Map<any, any>): Map<any, any>;
    public static reduceTo<S, T, K, M>(param0: Grouping<any, any>, param1: Map<any, any>, param2: Function3<any>): Map<any, any>;
    public static fold<T, K, R>(param0: Grouping<any, any>, param1: Function2<any>, param2: Function3<any>): Map<any, any>;
    public static fold<T, K, R>(param0: Grouping<any, any>, param1: Object, param2: Function2<any>): Map<any, any>;
    public static reduce<S, T, K>(param0: Grouping<any, any>, param1: Function3<any>): Map<any, any>;
    public static foldTo<T, K, R, M>(param0: Grouping<any, any>, param1: Map<any, any>, param2: Function2<any>, param3: Function3<any>): Map<any, any>;
    public static aggregateTo<T, K, R, M>(param0: Grouping<any, any>, param1: Map<any, any>, param2: Function4<any>): Map<any, any>;
    public static aggregate<T, K, R>(param0: Grouping<any, any>, param1: Function4<any>): Map<any, any>;
    public static foldTo<T, K, R, M>(param0: Grouping<any, any>, param1: Map<any, any>, param2: Object, param3: Function2<any>): Map<any, any>;
}

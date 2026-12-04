import Object from '../../java/lang/Object';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Comparable from '../../java/lang/Comparable';
import Class from '../../java/lang/Class';
import Function2 from '../../kotlin/jvm/functions/Function2';
import Comparator from '../../java/util/Comparator';
export default class ComparisonsKt__ComparisonsKt {
    public static class: Class<ComparisonsKt__ComparisonsKt>;
    public constructor();
    public static compareValuesBy<T>(param0: Object, param1: Object, param2: Function1<any>[]): number;
    public static nullsLast<T>(param0: Comparator<any>): Comparator<any>;
    public static reversed<T>(param0: Comparator<any>): Comparator<any>;
    public static compareValues<T>(param0: Comparable<any> | undefined, param1: Comparable<any> | undefined): number;
    public static compareBy<T>(param0: Function1<any>[]): Comparator<any>;
    public static then<T>(param0: Comparator<any>, param1: Comparator<any>): Comparator<any>;
    public static naturalOrder<T>(): Comparator<any>;
    public static thenDescending<T>(param0: Comparator<any>, param1: Comparator<any>): Comparator<any>;
    public static reverseOrder<T>(): Comparator<any>;
    public static nullsFirst<T>(param0: Comparator<any>): Comparator<any>;
}

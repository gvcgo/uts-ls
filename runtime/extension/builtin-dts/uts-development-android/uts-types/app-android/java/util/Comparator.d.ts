import ToDoubleFunction from '../../java/util/function/ToDoubleFunction';
import ToIntFunction from '../../java/util/function/ToIntFunction';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import ToLongFunction from '../../java/util/function/ToLongFunction';
import Function from '../../java/util/function/Function';
export default interface Comparator<T> {
    reversed(): Comparator<any>;
    equals(param0: Object): boolean;
    thenComparing(param0: Comparator<any>): Comparator<any>;
    thenComparing<U>(param0: Function<any, any>, param1: Comparator<any>): Comparator<any>;
    compare(param0: Object, param1: Object): number;
    thenComparingInt(param0: ToIntFunction<any>): Comparator<any>;
    thenComparingLong(param0: ToLongFunction<any>): Comparator<any>;
    thenComparingDouble(param0: ToDoubleFunction<any>): Comparator<any>;
    thenComparing<U>(param0: Function<any, any>): Comparator<any>;
    static comparingLong<T>(param0: ToLongFunction<any>): Comparator<any>;
    static naturalOrder<T>(): Comparator<any>;
    static comparing<T, U>(param0: Function<any, any>, param1: Comparator<any>): Comparator<any>;
    static nullsLast<T>(param0: Comparator<any>): Comparator<any>;
    static comparingDouble<T>(param0: ToDoubleFunction<any>): Comparator<any>;
    static comparing<T, U>(param0: Function<any, any>): Comparator<any>;
    static reverseOrder<T>(): Comparator<any>;
    static nullsFirst<T>(param0: Comparator<any>): Comparator<any>;
    static comparingInt<T>(param0: ToIntFunction<any>): Comparator<any>;
}

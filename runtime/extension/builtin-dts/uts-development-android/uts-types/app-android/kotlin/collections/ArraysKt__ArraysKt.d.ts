import List from '../../java/util/List';
import Pair from '../../kotlin/Pair';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Function0 from '../../kotlin/jvm/functions/Function0';
import ArraysKt__ArraysJVMKt from '../../kotlin/collections/ArraysKt__ArraysJVMKt';
export default class ArraysKt__ArraysKt extends ArraysKt__ArraysJVMKt {
    public static class: Class<ArraysKt__ArraysKt>;
    public constructor();
    public static contentDeepEquals<T>(param0: Object[] | undefined, param1: Object[] | undefined): boolean;
    public static contentDeepToString<T>(param0: Object[] | undefined): string;
    public static unzip<T, R>(param0: Pair<any, any>[]): Pair<any, any>;
    public static flatten<T>(param0: Object[][]): List<any>;
}

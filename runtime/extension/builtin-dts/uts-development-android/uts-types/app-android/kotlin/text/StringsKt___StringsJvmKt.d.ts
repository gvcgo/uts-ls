import BigDecimal from '../../java/math/BigDecimal';
import CharSequence from '../../java/lang/CharSequence';
import SortedSet from '../../java/util/SortedSet';
import Character from '../../java/lang/Character';
import StringsKt__StringsKt from '../../kotlin/text/StringsKt__StringsKt';
import BigInteger from '../../java/math/BigInteger';
import Function1 from '../../kotlin/jvm/functions/Function1';
import Class from '../../java/lang/Class';
import Comparator from '../../java/util/Comparator';
export default class StringsKt___StringsJvmKt extends StringsKt__StringsKt {
    public static class: Class<StringsKt___StringsJvmKt>;
    public constructor();
    public static toSortedSet(param0: CharSequence): SortedSet<any>;
    public static maxWith(param0: CharSequence, param1: Comparator<any>): Character;
    public static maxBy<R>(param0: CharSequence, param1: Function1<any>): Character;
    public static min(param0: CharSequence): Character;
    public static minBy<R>(param0: CharSequence, param1: Function1<any>): Character;
    public static max(param0: CharSequence): Character;
    public static minWith(param0: CharSequence, param1: Comparator<any>): Character;
}

import Float from '../../java/lang/Float';
import Double from '../../java/lang/Double';
import MathContext from '../../java/math/MathContext';
import BigDecimal from '../../java/math/BigDecimal';
import BigInteger from '../../java/math/BigInteger';
import Class from '../../java/lang/Class';
import StringsKt__StringBuilderKt from '../../kotlin/text/StringsKt__StringBuilderKt';
export default class StringsKt__StringNumberConversionsJVMKt extends StringsKt__StringBuilderKt {
    public static class: Class<StringsKt__StringNumberConversionsJVMKt>;
    public constructor();
    public static toBigDecimalOrNull(param0: string): BigDecimal | undefined;
    public static toBigDecimalOrNull(param0: string, param1: MathContext): BigDecimal | undefined;
    public static toBigIntegerOrNull(param0: string, param1: number): BigInteger | undefined;
    public static toFloatOrNull(param0: string): Float | undefined;
    public static toDoubleOrNull(param0: string): Double | undefined;
    public static toBigIntegerOrNull(param0: string): BigInteger | undefined;
}

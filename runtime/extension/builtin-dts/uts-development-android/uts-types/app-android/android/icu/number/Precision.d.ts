import { CurrencyUsage } from '../../../android/icu/util/Currency/CurrencyUsage';
import BigDecimal from '../../../java/math/BigDecimal';
import FractionPrecision from '../../../android/icu/number/FractionPrecision';
import CurrencyPrecision from '../../../android/icu/number/CurrencyPrecision';
import Class from '../../../java/lang/Class';
export default class Precision {
    public static class: Class<Precision>;
    public constructor();
    public static integer(): FractionPrecision;
    public static fixedSignificantDigits(param0: number): Precision;
    public static unlimited(): Precision;
    public static maxSignificantDigits(param0: number): Precision;
    public static currency(param0: CurrencyUsage): CurrencyPrecision;
    public static maxFraction(param0: number): FractionPrecision;
    public static minMaxSignificantDigits(param0: number, param1: number): Precision;
    public static minMaxFraction(param0: number, param1: number): FractionPrecision;
    public static fixedFraction(param0: number): FractionPrecision;
    public static minFraction(param0: number): FractionPrecision;
    public static minSignificantDigits(param0: number): Precision;
    public static increment(param0: BigDecimal): Precision;
}

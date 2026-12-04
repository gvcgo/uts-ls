import Precision from '../../../android/icu/number/Precision';
import Class from '../../../java/lang/Class';
import Currency from '../../../android/icu/util/Currency';
export default class CurrencyPrecision extends Precision {
    public static class: Class<CurrencyPrecision>;
    public constructor();
    public withCurrency(param0: Currency): Precision;
}

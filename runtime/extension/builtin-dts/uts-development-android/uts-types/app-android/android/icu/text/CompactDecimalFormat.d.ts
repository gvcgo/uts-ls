import DecimalFormat from '../../../android/icu/text/DecimalFormat';
import CharSequence from '../../../java/lang/CharSequence';
import ParsePosition from '../../../java/text/ParsePosition';
import CurrencyAmount from '../../../android/icu/util/CurrencyAmount';
import ULocale from '../../../android/icu/util/ULocale';
import { CompactStyle } from '../../../android/icu/text/CompactDecimalFormat/CompactStyle';
import Locale from '../../../java/util/Locale';
import NumberFormat from '../../../android/icu/text/NumberFormat';
import Class from '../../../java/lang/Class';
import Number from '../../../java/lang/Number';
export default class CompactDecimalFormat extends DecimalFormat {
    public static class: Class<CompactDecimalFormat>;
    static CompactStyle: typeof CompactStyle;
    public constructor();
    public parse(param0: string): Number;
    public parse(param0: string, param1: ParsePosition): Number;
    public parseCurrency(param0: CharSequence, param1: ParsePosition): CurrencyAmount;
    public static getInstance(param0: Locale): NumberFormat;
    public static getInstance(param0: ULocale): NumberFormat;
    public static getInstance(param0: ULocale, param1: number): NumberFormat;
    public static getInstance(): NumberFormat;
    public static getInstance(param0: Locale, param1: number): NumberFormat;
    public static getInstance(param0: number): NumberFormat;
}

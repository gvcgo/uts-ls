import Format from '../../../java/text/Format';
import Measure from '../../../android/icu/util/Measure';
import Class from '../../../java/lang/Class';
import Number from '../../../java/lang/Number';
import FormattedNumber from '../../../android/icu/number/FormattedNumber';
import NumberFormatterSettings from '../../../android/icu/number/NumberFormatterSettings';
export default class LocalizedNumberFormatter extends NumberFormatterSettings {
    public static class: Class<LocalizedNumberFormatter>;
    public constructor();
    public format(param0: Measure): FormattedNumber;
    public toFormat(): Format;
    public format(param0: number): FormattedNumber;
    public format(param0: Number): FormattedNumber;
    public format(param0: number): FormattedNumber;
}

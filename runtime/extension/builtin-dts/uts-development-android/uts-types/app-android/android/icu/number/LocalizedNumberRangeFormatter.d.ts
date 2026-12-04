import NumberRangeFormatterSettings from '../../../android/icu/number/NumberRangeFormatterSettings';
import FormattedNumberRange from '../../../android/icu/number/FormattedNumberRange';
import Class from '../../../java/lang/Class';
import Number from '../../../java/lang/Number';
export default class LocalizedNumberRangeFormatter extends NumberRangeFormatterSettings {
    public static class: Class<LocalizedNumberRangeFormatter>;
    public constructor();
    public formatRange(param0: number, param1: number): FormattedNumberRange;
    public formatRange(param0: Number, param1: Number): FormattedNumberRange;
    public formatRange(param0: number, param1: number): FormattedNumberRange;
}

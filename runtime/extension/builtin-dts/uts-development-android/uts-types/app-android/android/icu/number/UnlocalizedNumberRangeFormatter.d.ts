import NumberRangeFormatterSettings from '../../../android/icu/number/NumberRangeFormatterSettings';
import Locale from '../../../java/util/Locale';
import Class from '../../../java/lang/Class';
import LocalizedNumberRangeFormatter from '../../../android/icu/number/LocalizedNumberRangeFormatter';
import ULocale from '../../../android/icu/util/ULocale';
export default class UnlocalizedNumberRangeFormatter extends NumberRangeFormatterSettings {
    public static class: Class<UnlocalizedNumberRangeFormatter>;
    public constructor();
    public locale(param0: Locale): LocalizedNumberRangeFormatter;
    public locale(param0: ULocale): LocalizedNumberRangeFormatter;
}

import Locale from '../../../java/util/Locale';
import LocalizedNumberFormatter from '../../../android/icu/number/LocalizedNumberFormatter';
import Class from '../../../java/lang/Class';
import ULocale from '../../../android/icu/util/ULocale';
import NumberFormatterSettings from '../../../android/icu/number/NumberFormatterSettings';
export default class UnlocalizedNumberFormatter extends NumberFormatterSettings {
    public static class: Class<UnlocalizedNumberFormatter>;
    public constructor();
    public locale(param0: Locale): LocalizedNumberFormatter;
    public locale(param0: ULocale): LocalizedNumberFormatter;
}

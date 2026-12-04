import { UnitWidth } from '../../../android/icu/number/NumberFormatter/UnitWidth';
import { SignDisplay } from '../../../android/icu/number/NumberFormatter/SignDisplay';
import Locale from '../../../java/util/Locale';
import { DecimalSeparatorDisplay } from '../../../android/icu/number/NumberFormatter/DecimalSeparatorDisplay';
import { GroupingStrategy } from '../../../android/icu/number/NumberFormatter/GroupingStrategy';
import LocalizedNumberFormatter from '../../../android/icu/number/LocalizedNumberFormatter';
import Class from '../../../java/lang/Class';
import UnlocalizedNumberFormatter from '../../../android/icu/number/UnlocalizedNumberFormatter';
import ULocale from '../../../android/icu/util/ULocale';
export default class NumberFormatter {
    public static class: Class<NumberFormatter>;
    static UnitWidth: typeof UnitWidth;
    static SignDisplay: typeof SignDisplay;
    static DecimalSeparatorDisplay: typeof DecimalSeparatorDisplay;
    static GroupingStrategy: typeof GroupingStrategy;
    public static withLocale(param0: ULocale): LocalizedNumberFormatter;
    public static withLocale(param0: Locale): LocalizedNumberFormatter;
    public static with(): UnlocalizedNumberFormatter;
}

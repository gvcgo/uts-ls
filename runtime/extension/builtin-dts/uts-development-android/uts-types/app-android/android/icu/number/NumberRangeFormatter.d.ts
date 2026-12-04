import { RangeIdentityResult } from '../../../android/icu/number/NumberRangeFormatter/RangeIdentityResult';
import Locale from '../../../java/util/Locale';
import UnlocalizedNumberRangeFormatter from '../../../android/icu/number/UnlocalizedNumberRangeFormatter';
import Class from '../../../java/lang/Class';
import { RangeIdentityFallback } from '../../../android/icu/number/NumberRangeFormatter/RangeIdentityFallback';
import LocalizedNumberRangeFormatter from '../../../android/icu/number/LocalizedNumberRangeFormatter';
import { RangeCollapse } from '../../../android/icu/number/NumberRangeFormatter/RangeCollapse';
import ULocale from '../../../android/icu/util/ULocale';
export default class NumberRangeFormatter {
    public static class: Class<NumberRangeFormatter>;
    static RangeIdentityFallback: typeof RangeIdentityFallback;
    static RangeCollapse: typeof RangeCollapse;
    static RangeIdentityResult: typeof RangeIdentityResult;
    public static withLocale(param0: Locale): LocalizedNumberRangeFormatter;
    public static withLocale(param0: ULocale): LocalizedNumberRangeFormatter;
    public static with(): UnlocalizedNumberRangeFormatter;
}

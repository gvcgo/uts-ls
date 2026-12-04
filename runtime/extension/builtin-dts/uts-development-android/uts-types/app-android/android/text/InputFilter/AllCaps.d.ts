import Spanned from '../../../android/text/Spanned';
import CharSequence from '../../../java/lang/CharSequence';
import Locale from '../../../java/util/Locale';
import Class from '../../../java/lang/Class';
import InputFilter from '../../../android/text/InputFilter';
export default class AllCaps implements InputFilter {
    public static class: Class<AllCaps>;
    public constructor();
    public constructor(param0: Locale);
    public filter(param0: CharSequence, param1: number, param2: number, param3: Spanned, param4: number, param5: number): CharSequence;
}

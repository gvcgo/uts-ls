import Spanned from '../../android/text/Spanned';
import AllCaps from '../../android/text/InputFilter/AllCaps';
import CharSequence from '../../java/lang/CharSequence';
import LengthFilter from '../../android/text/InputFilter/LengthFilter';
import Class from '../../java/lang/Class';
export default interface InputFilter {
    static AllCaps: typeof AllCaps;
    static LengthFilter: typeof LengthFilter;
    filter(param0: CharSequence, param1: number, param2: number, param3: Spanned, param4: number, param5: number): CharSequence;
}

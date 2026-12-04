import Spanned from '../../../android/text/Spanned';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
import InputFilter from '../../../android/text/InputFilter';
export default class LengthFilter implements InputFilter {
    public static class: Class<LengthFilter>;
    public constructor(param0: number);
    public getMax(): number;
    public filter(param0: CharSequence, param1: number, param2: number, param3: Spanned, param4: number, param5: number): CharSequence;
}

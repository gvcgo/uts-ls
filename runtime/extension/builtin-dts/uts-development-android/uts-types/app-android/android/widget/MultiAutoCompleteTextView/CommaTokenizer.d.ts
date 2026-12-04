import Tokenizer from '../../../android/widget/MultiAutoCompleteTextView/Tokenizer';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
export default class CommaTokenizer implements Tokenizer {
    public static class: Class<CommaTokenizer>;
    public constructor();
    public findTokenStart(param0: CharSequence, param1: number): number;
    public findTokenEnd(param0: CharSequence, param1: number): number;
    public terminateToken(param0: CharSequence): CharSequence;
}

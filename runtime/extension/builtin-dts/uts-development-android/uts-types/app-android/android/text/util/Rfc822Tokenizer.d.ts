import Rfc822Token from '../../../android/text/util/Rfc822Token';
import Tokenizer from '../../../android/widget/MultiAutoCompleteTextView/Tokenizer';
import CharSequence from '../../../java/lang/CharSequence';
import Collection from '../../../java/util/Collection';
import Class from '../../../java/lang/Class';
export default class Rfc822Tokenizer implements Tokenizer {
    public static class: Class<Rfc822Tokenizer>;
    public constructor();
    public findTokenStart(param0: CharSequence, param1: number): number;
    public findTokenEnd(param0: CharSequence, param1: number): number;
    public terminateToken(param0: CharSequence): CharSequence;
    public static tokenize(param0: CharSequence): Rfc822Token[];
    public static tokenize(param0: CharSequence, param1: Collection<any>): void;
}

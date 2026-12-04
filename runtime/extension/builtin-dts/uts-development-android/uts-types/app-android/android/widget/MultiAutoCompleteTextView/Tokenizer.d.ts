import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
export default interface Tokenizer {
    findTokenStart(param0: CharSequence, param1: number): number;
    findTokenEnd(param0: CharSequence, param1: number): number;
    terminateToken(param0: CharSequence): CharSequence;
}

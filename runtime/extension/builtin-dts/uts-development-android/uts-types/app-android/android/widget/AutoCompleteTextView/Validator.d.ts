import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
export default interface Validator {
    isValid(param0: CharSequence): boolean;
    fixText(param0: CharSequence): CharSequence;
}

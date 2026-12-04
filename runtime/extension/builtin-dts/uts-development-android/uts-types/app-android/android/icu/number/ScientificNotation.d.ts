import { SignDisplay } from '../../../android/icu/number/NumberFormatter/SignDisplay';
import Notation from '../../../android/icu/number/Notation';
import Class from '../../../java/lang/Class';
export default class ScientificNotation extends Notation {
    public static class: Class<ScientificNotation>;
    public constructor();
    public withMinExponentDigits(param0: number): ScientificNotation;
    public withExponentSignDisplay(param0: SignDisplay): ScientificNotation;
}

import ScientificNotation from '../../../android/icu/number/ScientificNotation';
import CompactNotation from '../../../android/icu/number/CompactNotation';
import SimpleNotation from '../../../android/icu/number/SimpleNotation';
import Class from '../../../java/lang/Class';
export default class Notation {
    public static class: Class<Notation>;
    public constructor();
    public static engineering(): ScientificNotation;
    public static simple(): SimpleNotation;
    public static scientific(): ScientificNotation;
    public static compactLong(): CompactNotation;
    public static compactShort(): CompactNotation;
}

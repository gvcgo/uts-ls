import CharSequence from '../../../java/lang/CharSequence';
import StringBuilder from '../../../java/lang/StringBuilder';
import Class from '../../../java/lang/Class';
import { Error } from '../../../android/icu/text/IDNA/Error';
import Info from '../../../android/icu/text/IDNA/Info';
export default class IDNA {
    public static class: Class<IDNA>;
    public static CHECK_CONTEXTO: number;
    public static NONTRANSITIONAL_TO_UNICODE: number;
    public static CHECK_BIDI: number;
    public static DEFAULT: number;
    public static CHECK_CONTEXTJ: number;
    public static USE_STD3_RULES: number;
    public static NONTRANSITIONAL_TO_ASCII: number;
    static Error: typeof Error;
    static Info: typeof Info;
    public constructor();
    public labelToASCII(param0: CharSequence, param1: StringBuilder, param2: Info): StringBuilder;
    public nameToUnicode(param0: CharSequence, param1: StringBuilder, param2: Info): StringBuilder;
    public nameToASCII(param0: CharSequence, param1: StringBuilder, param2: Info): StringBuilder;
    public labelToUnicode(param0: CharSequence, param1: StringBuilder, param2: Info): StringBuilder;
    public static getUTS46Instance(param0: number): IDNA;
}

import DecimalFormat from '../../../android/icu/text/DecimalFormat';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ULocale from '../../../android/icu/util/ULocale';
export default class ScientificNumberFormatter {
    public static class: Class<ScientificNumberFormatter>;
    public format(param0: Object): string;
    public static getMarkupInstance(param0: ULocale, param1: string, param2: string): ScientificNumberFormatter;
    public static getMarkupInstance(param0: DecimalFormat, param1: string, param2: string): ScientificNumberFormatter;
    public static getSuperscriptInstance(param0: ULocale): ScientificNumberFormatter;
    public static getSuperscriptInstance(param0: DecimalFormat): ScientificNumberFormatter;
}

import UnicodeMatcher from '../../../android/icu/text/UnicodeMatcher';
import Class from '../../../java/lang/Class';
import Replaceable from '../../../android/icu/text/Replaceable';
export default class UnicodeFilter implements UnicodeMatcher {
    public static class: Class<UnicodeFilter>;
    public constructor();
    public matches(param0: Replaceable, param1: number[], param2: number, param3: boolean): number;
    public contains(param0: number): boolean;
}

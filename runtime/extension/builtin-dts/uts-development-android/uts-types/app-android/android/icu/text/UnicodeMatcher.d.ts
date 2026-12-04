import UnicodeSet from '../../../android/icu/text/UnicodeSet';
import Class from '../../../java/lang/Class';
import Replaceable from '../../../android/icu/text/Replaceable';
export default interface UnicodeMatcher {
    static ETHER: string;
    static U_MISMATCH: number;
    static U_MATCH: number;
    static U_PARTIAL_MATCH: number;
    matchesIndexValue(param0: number): boolean;
    matches(param0: Replaceable, param1: number[], param2: number, param3: boolean): number;
    addMatchSetTo(param0: UnicodeSet): void;
    toPattern(param0: boolean): string;
}

import MatchResult from '../../../../java/util/regex/MatchResult';
import Class from '../../../../java/lang/Class';
import Pattern from '../../../../java/util/regex/Pattern';
import ZipRange from '../../../../androidx/core/text/util/FindAddress/ZipRange';
export default class FindAddress {
    public static class: Class<FindAddress>;
    public static isValidZipCode(param0: string): boolean;
    public static isValidZipCode(param0: string, param1: string): boolean;
    public static findAddress(param0: string): string;
    public static matchState(param0: string, param1: number): MatchResult;
    public static isValidLocationName(param0: string): boolean;
    public static matchHouseNumber(param0: string, param1: number): MatchResult;
}

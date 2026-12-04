import CharSequence from '../../../../../java/lang/CharSequence';
import Map from '../../../../../java/util/Map';
import StringBuilder from '../../../../../java/lang/StringBuilder';
import Result from '../../../../../com/dcloud/zxing2/Result';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Class from '../../../../../java/lang/Class';
import Pattern from '../../../../../java/util/regex/Pattern';
export default class ResultParser {
    public static class: Class<ResultParser>;
    public constructor();
    public parse(param0: Result): ParsedResult;
    public static matchPrefixedField(param0: string, param1: string, param2: string, param3: boolean): string[];
    public static urlDecode(param0: string): string;
    protected static unescapeBackslash(param0: string): string;
    protected static isSubstringOfDigits(param0: CharSequence, param1: number, param2: number): boolean;
    protected static maybeAppend(param0: string, param1: StringBuilder): void;
    protected static isStringOfDigits(param0: CharSequence, param1: number): boolean;
    protected static maybeWrap(param0: string): string[];
    protected static parseHexDigit(param0: string): number;
    protected static getMassagedText(param0: Result): string;
    public static parseNameValuePairs(param0: string): Map<any, any>;
    public static parseResult(param0: Result): ParsedResult;
    protected static maybeAppend(param0: string[], param1: StringBuilder): void;
    public static matchSinglePrefixedField(param0: string, param1: string, param2: string, param3: boolean): string;
}

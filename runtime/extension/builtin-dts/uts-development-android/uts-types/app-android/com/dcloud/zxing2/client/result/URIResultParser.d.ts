import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Result from '../../../../../com/dcloud/zxing2/Result';
import Class from '../../../../../java/lang/Class';
import Pattern from '../../../../../java/util/regex/Pattern';
import URIParsedResult from '../../../../../com/dcloud/zxing2/client/result/URIParsedResult';
export default class URIResultParser extends ResultParser {
    public static class: Class<URIResultParser>;
    public constructor();
    public parse(param0: Result): ParsedResult;
    public parse(param0: Result): URIParsedResult;
    public static isBasicallyValidURI(param0: string): boolean;
}

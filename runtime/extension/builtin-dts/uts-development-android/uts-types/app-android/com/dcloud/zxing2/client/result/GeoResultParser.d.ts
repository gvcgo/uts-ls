import GeoParsedResult from '../../../../../com/dcloud/zxing2/client/result/GeoParsedResult';
import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import Result from '../../../../../com/dcloud/zxing2/Result';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Class from '../../../../../java/lang/Class';
import Pattern from '../../../../../java/util/regex/Pattern';
export default class GeoResultParser extends ResultParser {
    public static class: Class<GeoResultParser>;
    public constructor();
    public parse(param0: Result): GeoParsedResult;
    public parse(param0: Result): ParsedResult;
}

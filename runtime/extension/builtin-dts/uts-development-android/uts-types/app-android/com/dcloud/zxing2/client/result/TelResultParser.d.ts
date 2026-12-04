import TelParsedResult from '../../../../../com/dcloud/zxing2/client/result/TelParsedResult';
import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import Result from '../../../../../com/dcloud/zxing2/Result';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Class from '../../../../../java/lang/Class';
export default class TelResultParser extends ResultParser {
    public static class: Class<TelResultParser>;
    public constructor();
    public parse(param0: Result): TelParsedResult;
    public parse(param0: Result): ParsedResult;
}

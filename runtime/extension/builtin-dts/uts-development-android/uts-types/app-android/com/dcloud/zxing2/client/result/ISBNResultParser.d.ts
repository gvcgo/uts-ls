import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import ISBNParsedResult from '../../../../../com/dcloud/zxing2/client/result/ISBNParsedResult';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Result from '../../../../../com/dcloud/zxing2/Result';
import Class from '../../../../../java/lang/Class';
export default class ISBNResultParser extends ResultParser {
    public static class: Class<ISBNResultParser>;
    public constructor();
    public parse(param0: Result): ParsedResult;
    public parse(param0: Result): ISBNParsedResult;
}

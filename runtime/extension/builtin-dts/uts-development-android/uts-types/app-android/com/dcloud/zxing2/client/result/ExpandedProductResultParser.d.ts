import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import Result from '../../../../../com/dcloud/zxing2/Result';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Class from '../../../../../java/lang/Class';
import ExpandedProductParsedResult from '../../../../../com/dcloud/zxing2/client/result/ExpandedProductParsedResult';
export default class ExpandedProductResultParser extends ResultParser {
    public static class: Class<ExpandedProductResultParser>;
    public constructor();
    public parse(param0: Result): ExpandedProductParsedResult;
    public parse(param0: Result): ParsedResult;
}

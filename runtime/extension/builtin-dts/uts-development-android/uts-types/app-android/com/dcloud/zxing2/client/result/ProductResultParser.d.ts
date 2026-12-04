import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import ProductParsedResult from '../../../../../com/dcloud/zxing2/client/result/ProductParsedResult';
import Result from '../../../../../com/dcloud/zxing2/Result';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Class from '../../../../../java/lang/Class';
export default class ProductResultParser extends ResultParser {
    public static class: Class<ProductResultParser>;
    public constructor();
    public parse(param0: Result): ProductParsedResult;
    public parse(param0: Result): ParsedResult;
}

import AbstractDoCoMoResultParser from '../../../../../com/dcloud/zxing2/client/result/AbstractDoCoMoResultParser';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Result from '../../../../../com/dcloud/zxing2/Result';
import Class from '../../../../../java/lang/Class';
import URIParsedResult from '../../../../../com/dcloud/zxing2/client/result/URIParsedResult';
export default class BookmarkDoCoMoResultParser extends AbstractDoCoMoResultParser {
    public static class: Class<BookmarkDoCoMoResultParser>;
    public constructor();
    public parse(param0: Result): ParsedResult;
    public parse(param0: Result): URIParsedResult;
}

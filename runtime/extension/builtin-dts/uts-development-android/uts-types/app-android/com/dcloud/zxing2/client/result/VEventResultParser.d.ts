import CalendarParsedResult from '../../../../../com/dcloud/zxing2/client/result/CalendarParsedResult';
import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import CharSequence from '../../../../../java/lang/CharSequence';
import Result from '../../../../../com/dcloud/zxing2/Result';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Class from '../../../../../java/lang/Class';
export default class VEventResultParser extends ResultParser {
    public static class: Class<VEventResultParser>;
    public constructor();
    public parse(param0: Result): CalendarParsedResult;
    public parse(param0: Result): ParsedResult;
}

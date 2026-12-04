import SMSParsedResult from '../../../../../com/dcloud/zxing2/client/result/SMSParsedResult';
import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Result from '../../../../../com/dcloud/zxing2/Result';
import Class from '../../../../../java/lang/Class';
export default class SMSTOMMSTOResultParser extends ResultParser {
    public static class: Class<SMSTOMMSTOResultParser>;
    public constructor();
    public parse(param0: Result): ParsedResult;
    public parse(param0: Result): SMSParsedResult;
}

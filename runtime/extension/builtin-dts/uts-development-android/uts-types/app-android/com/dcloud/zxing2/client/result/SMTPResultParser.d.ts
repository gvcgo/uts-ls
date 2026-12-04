import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Result from '../../../../../com/dcloud/zxing2/Result';
import EmailAddressParsedResult from '../../../../../com/dcloud/zxing2/client/result/EmailAddressParsedResult';
import Class from '../../../../../java/lang/Class';
export default class SMTPResultParser extends ResultParser {
    public static class: Class<SMTPResultParser>;
    public constructor();
    public parse(param0: Result): ParsedResult;
    public parse(param0: Result): EmailAddressParsedResult;
}

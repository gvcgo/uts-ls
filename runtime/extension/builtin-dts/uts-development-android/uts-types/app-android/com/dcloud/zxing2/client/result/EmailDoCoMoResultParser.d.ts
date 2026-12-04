import AbstractDoCoMoResultParser from '../../../../../com/dcloud/zxing2/client/result/AbstractDoCoMoResultParser';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Result from '../../../../../com/dcloud/zxing2/Result';
import EmailAddressParsedResult from '../../../../../com/dcloud/zxing2/client/result/EmailAddressParsedResult';
import Class from '../../../../../java/lang/Class';
import Pattern from '../../../../../java/util/regex/Pattern';
export default class EmailDoCoMoResultParser extends AbstractDoCoMoResultParser {
    public static class: Class<EmailDoCoMoResultParser>;
    public constructor();
    public parse(param0: Result): ParsedResult;
    public parse(param0: Result): EmailAddressParsedResult;
    public static isBasicallyValidEmailAddress(param0: string): boolean;
}

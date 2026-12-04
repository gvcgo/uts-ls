import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import AddressBookParsedResult from '../../../../../com/dcloud/zxing2/client/result/AddressBookParsedResult';
import Result from '../../../../../com/dcloud/zxing2/Result';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Class from '../../../../../java/lang/Class';
export default class AddressBookAUResultParser extends ResultParser {
    public static class: Class<AddressBookAUResultParser>;
    public constructor();
    public parse(param0: Result): AddressBookParsedResult;
    public parse(param0: Result): ParsedResult;
}

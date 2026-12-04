import AddressBookParsedResult from '../../../../../com/dcloud/zxing2/client/result/AddressBookParsedResult';
import AbstractDoCoMoResultParser from '../../../../../com/dcloud/zxing2/client/result/AbstractDoCoMoResultParser';
import Result from '../../../../../com/dcloud/zxing2/Result';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Class from '../../../../../java/lang/Class';
export default class AddressBookDoCoMoResultParser extends AbstractDoCoMoResultParser {
    public static class: Class<AddressBookDoCoMoResultParser>;
    public constructor();
    public parse(param0: Result): AddressBookParsedResult;
    public parse(param0: Result): ParsedResult;
}

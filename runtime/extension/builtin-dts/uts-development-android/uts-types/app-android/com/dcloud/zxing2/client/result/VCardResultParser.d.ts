import CharSequence from '../../../../../java/lang/CharSequence';
import ByteArrayOutputStream from '../../../../../java/io/ByteArrayOutputStream';
import AddressBookParsedResult from '../../../../../com/dcloud/zxing2/client/result/AddressBookParsedResult';
import Collection from '../../../../../java/util/Collection';
import Iterable from '../../../../../java/lang/Iterable';
import List from '../../../../../java/util/List';
import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import StringBuilder from '../../../../../java/lang/StringBuilder';
import Result from '../../../../../com/dcloud/zxing2/Result';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Class from '../../../../../java/lang/Class';
import Pattern from '../../../../../java/util/regex/Pattern';
export default class VCardResultParser extends ResultParser {
    public static class: Class<VCardResultParser>;
    public constructor();
    public parse(param0: Result): AddressBookParsedResult;
    public parse(param0: Result): ParsedResult;
    public static matchSingleVCardPrefixedField(param0: CharSequence, param1: string, param2: boolean, param3: boolean): List<any>;
    public static matchVCardPrefixedField(param0: CharSequence, param1: string, param2: boolean, param3: boolean): List<any>;
}

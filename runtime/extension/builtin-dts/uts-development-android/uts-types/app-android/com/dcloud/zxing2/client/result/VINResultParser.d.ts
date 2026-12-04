import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import CharSequence from '../../../../../java/lang/CharSequence';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Result from '../../../../../com/dcloud/zxing2/Result';
import Class from '../../../../../java/lang/Class';
import Pattern from '../../../../../java/util/regex/Pattern';
import VINParsedResult from '../../../../../com/dcloud/zxing2/client/result/VINParsedResult';
export default class VINResultParser extends ResultParser {
    public static class: Class<VINResultParser>;
    public constructor();
    public parse(param0: Result): ParsedResult;
    public parse(param0: Result): VINParsedResult;
}

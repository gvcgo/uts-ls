import ResultParser from '../../../../../com/dcloud/zxing2/client/result/ResultParser';
import Class from '../../../../../java/lang/Class';
export default class AbstractDoCoMoResultParser extends ResultParser {
    public static class: Class<AbstractDoCoMoResultParser>;
    public constructor();
    public static matchDoCoMoPrefixedField(param0: string, param1: string, param2: boolean): string[];
    public static matchSingleDoCoMoPrefixedField(param0: string, param1: string, param2: boolean): string;
}

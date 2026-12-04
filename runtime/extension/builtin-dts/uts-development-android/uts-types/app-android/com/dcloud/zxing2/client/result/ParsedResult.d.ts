import { ParsedResultType } from '../../../../../com/dcloud/zxing2/client/result/ParsedResultType';
import StringBuilder from '../../../../../java/lang/StringBuilder';
import Class from '../../../../../java/lang/Class';
export default class ParsedResult {
    public static class: Class<ParsedResult>;
    protected constructor(param0: ParsedResultType);
    public getDisplayResult(): string;
    public toString(): string;
    public getType(): ParsedResultType;
    public static maybeAppend(param0: string[], param1: StringBuilder): void;
    public static maybeAppend(param0: string, param1: StringBuilder): void;
}

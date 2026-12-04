import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
export default class TelParsedResult extends ParsedResult {
    public static class: Class<TelParsedResult>;
    public constructor(param0: string, param1: string, param2: string);
    public getDisplayResult(): string;
    public getTelURI(): string;
    public getTitle(): string;
    public getNumber(): string;
}

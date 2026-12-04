import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
export default class SMSParsedResult extends ParsedResult {
    public static class: Class<SMSParsedResult>;
    public constructor(param0: string, param1: string, param2: string, param3: string);
    public constructor(param0: string[], param1: string[], param2: string, param3: string);
    public getDisplayResult(): string;
    public getNumbers(): string[];
    public getSubject(): string;
    public getBody(): string;
    public getVias(): string[];
    public getSMSURI(): string;
}

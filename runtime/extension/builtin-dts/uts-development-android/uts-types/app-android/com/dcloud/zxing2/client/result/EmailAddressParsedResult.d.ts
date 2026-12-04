import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
export default class EmailAddressParsedResult extends ParsedResult {
    public static class: Class<EmailAddressParsedResult>;
    public constructor(param0: string);
    public constructor(param0: string[], param1: string[], param2: string[], param3: string, param4: string);
    public getTos(): string[];
    public getBCCs(): string[];
    public getMailtoURI(): string;
    public getDisplayResult(): string;
    public getCCs(): string[];
    public getSubject(): string;
    public getBody(): string;
    public getEmailAddress(): string;
}

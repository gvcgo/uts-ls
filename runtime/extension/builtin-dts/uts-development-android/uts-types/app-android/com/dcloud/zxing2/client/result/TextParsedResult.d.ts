import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
export default class TextParsedResult extends ParsedResult {
    public static class: Class<TextParsedResult>;
    public constructor(param0: string, param1: string);
    public getDisplayResult(): string;
    public getText(): string;
    public getLanguage(): string;
}

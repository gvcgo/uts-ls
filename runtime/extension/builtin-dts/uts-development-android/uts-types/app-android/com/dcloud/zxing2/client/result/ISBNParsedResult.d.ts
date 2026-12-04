import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
export default class ISBNParsedResult extends ParsedResult {
    public static class: Class<ISBNParsedResult>;
    public constructor(param0: string);
    public getDisplayResult(): string;
    public getISBN(): string;
}

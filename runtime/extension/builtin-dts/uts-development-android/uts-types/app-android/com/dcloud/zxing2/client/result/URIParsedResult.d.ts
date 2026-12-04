import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
import Pattern from '../../../../../java/util/regex/Pattern';
export default class URIParsedResult extends ParsedResult {
    public static class: Class<URIParsedResult>;
    public constructor(param0: string, param1: string);
    public getDisplayResult(): string;
    public getURI(): string;
    public getTitle(): string;
    public isPossiblyMaliciousURI(): boolean;
}

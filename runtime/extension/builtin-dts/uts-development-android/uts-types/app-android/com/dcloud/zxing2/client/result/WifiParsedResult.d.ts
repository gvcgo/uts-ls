import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
export default class WifiParsedResult extends ParsedResult {
    public static class: Class<WifiParsedResult>;
    public constructor(param0: string, param1: string, param2: string);
    public constructor(param0: string, param1: string, param2: string, param3: boolean);
    public getNetworkEncryption(): string;
    public getDisplayResult(): string;
    public isHidden(): boolean;
    public getSsid(): string;
    public getPassword(): string;
}

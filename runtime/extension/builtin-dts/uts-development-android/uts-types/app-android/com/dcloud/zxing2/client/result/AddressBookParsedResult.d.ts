import Class from '../../../../../java/lang/Class';
import ParsedResult from '../../../../../com/dcloud/zxing2/client/result/ParsedResult';
export default class AddressBookParsedResult extends ParsedResult {
    public static class: Class<AddressBookParsedResult>;
    public constructor(param0: string[], param1: string[], param2: string, param3: string[], param4: string[], param5: string[], param6: string[], param7: string, param8: string, param9: string[], param10: string[], param11: string, param12: string, param13: string, param14: string[], param15: string[]);
    public constructor(param0: string[], param1: string[], param2: string[], param3: string[], param4: string[], param5: string[], param6: string[]);
    public getPronunciation(): string;
    public getURLs(): string[];
    public getEmails(): string[];
    public getAddresses(): string[];
    public getNicknames(): string[];
    public getDisplayResult(): string;
    public getOrg(): string;
    public getTitle(): string;
    public getEmailTypes(): string[];
    public getNames(): string[];
    public getPhoneTypes(): string[];
    public getInstantMessenger(): string;
    public getGeo(): string[];
    public getPhoneNumbers(): string[];
    public getNote(): string;
    public getBirthday(): string;
    public getAddressTypes(): string[];
}

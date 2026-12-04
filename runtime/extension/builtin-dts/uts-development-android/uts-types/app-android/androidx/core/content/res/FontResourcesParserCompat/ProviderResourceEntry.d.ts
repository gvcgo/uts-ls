import Class from '../../../../../java/lang/Class';
import FontRequest from '../../../../../androidx/core/provider/FontRequest';
import FamilyResourceEntry from '../../../../../androidx/core/content/res/FontResourcesParserCompat/FamilyResourceEntry';
export default class ProviderResourceEntry implements FamilyResourceEntry {
    public static class: Class<ProviderResourceEntry>;
    public constructor(param0: FontRequest, param1: number, param2: number, param3: string);
    public constructor(param0: FontRequest, param1: number, param2: number);
    public getFetchStrategy(): number;
    public getTimeout(): number;
    public getRequest(): FontRequest;
    public getSystemFontFamilyName(): string;
}

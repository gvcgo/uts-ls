import Class from '../../../../java/lang/Class';
import FontInfo from '../../../../androidx/core/provider/FontsContractCompat/FontInfo';
export default class FontFamilyResult {
    public static class: Class<FontFamilyResult>;
    public static STATUS_OK: number;
    public static STATUS_WRONG_CERTIFICATES: number;
    public static STATUS_UNEXPECTED_DATA_PROVIDED: number;
    public constructor(param0: number, param1: FontInfo[]);
    public getStatusCode(): number;
    public getFonts(): FontInfo[];
    public static create(param0: number, param1: FontInfo[]): FontFamilyResult;
}

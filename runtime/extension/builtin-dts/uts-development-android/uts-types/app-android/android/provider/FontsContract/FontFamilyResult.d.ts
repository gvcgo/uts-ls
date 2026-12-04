import FontInfo from '../../../android/provider/FontsContract/FontInfo';
import Class from '../../../java/lang/Class';
export default class FontFamilyResult {
    public static class: Class<FontFamilyResult>;
    public static STATUS_OK: number;
    public static STATUS_WRONG_CERTIFICATES: number;
    public static STATUS_REJECTED: number;
    public static STATUS_UNEXPECTED_DATA_PROVIDED: number;
    public constructor();
    public getStatusCode(): number;
    public getFonts(): FontInfo[];
}

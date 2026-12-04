import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class FontInfo {
    public static class: Class<FontInfo>;
    public constructor(param0: Uri, param1: number, param2: number, param3: boolean, param4: number);
    public isItalic(): boolean;
    public getResultCode(): number;
    public getUri(): Uri;
    public getTtcIndex(): number;
    public getWeight(): number;
    public static create(param0: Uri, param1: number, param2: number, param3: boolean, param4: number): FontInfo;
}

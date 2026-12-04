import FontVariationAxis from '../../../android/graphics/fonts/FontVariationAxis';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class FontInfo {
    public static class: Class<FontInfo>;
    public constructor();
    public isItalic(): boolean;
    public getResultCode(): number;
    public getUri(): Uri;
    public getAxes(): FontVariationAxis[];
    public getTtcIndex(): number;
    public getWeight(): number;
}

import Typeface from '../../../android/graphics/Typeface';
import Class from '../../../java/lang/Class';
import FontFamily from '../../../android/graphics/fonts/FontFamily';
import FontStyle from '../../../android/graphics/fonts/FontStyle';
export default class CustomFallbackBuilder {
    public static class: Class<CustomFallbackBuilder>;
    public constructor(param0: FontFamily);
    public setSystemFallback(param0: string): CustomFallbackBuilder;
    public setStyle(param0: FontStyle): CustomFallbackBuilder;
    public addCustomFallback(param0: FontFamily): CustomFallbackBuilder;
    public build(): Typeface;
    public static getMaxCustomFallbackCount(): number;
}

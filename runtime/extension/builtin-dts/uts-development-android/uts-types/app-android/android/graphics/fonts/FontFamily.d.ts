import Builder from '../../../android/graphics/fonts/FontFamily/Builder';
import Class from '../../../java/lang/Class';
import Font from '../../../android/graphics/fonts/Font';
export default class FontFamily {
    public static class: Class<FontFamily>;
    static Builder: typeof Builder;
    public constructor();
    public getSize(): number;
    public getFont(param0: number): Font;
}

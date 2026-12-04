import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class FontStyle {
    public static class: Class<FontStyle>;
    public static FONT_WEIGHT_THIN: number;
    public static FONT_WEIGHT_BOLD: number;
    public static FONT_WEIGHT_MEDIUM: number;
    public static FONT_WEIGHT_EXTRA_BOLD: number;
    public static FONT_WEIGHT_EXTRA_LIGHT: number;
    public static FONT_WEIGHT_BLACK: number;
    public static FONT_SLANT_ITALIC: number;
    public static FONT_WEIGHT_MAX: number;
    public static FONT_WEIGHT_LIGHT: number;
    public static FONT_WEIGHT_MIN: number;
    public static FONT_WEIGHT_NORMAL: number;
    public static FONT_WEIGHT_SEMI_BOLD: number;
    public static FONT_SLANT_UPRIGHT: number;
    public constructor(param0: number, param1: number);
    public constructor();
    public getSlant(): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getWeight(): number;
    public hashCode(): number;
}

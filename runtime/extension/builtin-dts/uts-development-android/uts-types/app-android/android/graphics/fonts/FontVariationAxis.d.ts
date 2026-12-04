import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class FontVariationAxis {
    public static class: Class<FontVariationAxis>;
    public constructor(param0: string, param1: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getTag(): string;
    public getStyleValue(): number;
    public hashCode(): number;
    public static fromFontVariationSettings(param0: string): FontVariationAxis[];
    public static toFontVariationSettings(param0: FontVariationAxis[]): string;
}

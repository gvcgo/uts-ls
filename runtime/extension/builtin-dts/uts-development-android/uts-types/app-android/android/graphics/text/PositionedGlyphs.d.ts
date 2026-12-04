import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Font from '../../../android/graphics/fonts/Font';
export default class PositionedGlyphs {
    public static class: Class<PositionedGlyphs>;
    public constructor();
    public getAscent(): number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getOffsetX(): number;
    public getDescent(): number;
    public getAdvance(): number;
    public getGlyphY(param0: number): number;
    public glyphCount(): number;
    public getGlyphX(param0: number): number;
    public getOffsetY(): number;
    public getGlyphId(param0: number): number;
    public getFont(param0: number): Font;
    public hashCode(): number;
}

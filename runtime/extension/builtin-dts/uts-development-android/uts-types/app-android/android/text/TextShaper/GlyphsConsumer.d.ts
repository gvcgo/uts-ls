import PositionedGlyphs from '../../../android/graphics/text/PositionedGlyphs';
import TextPaint from '../../../android/text/TextPaint';
import Class from '../../../java/lang/Class';
export default interface GlyphsConsumer {
    accept(param0: number, param1: number, param2: PositionedGlyphs, param3: TextPaint): void;
}

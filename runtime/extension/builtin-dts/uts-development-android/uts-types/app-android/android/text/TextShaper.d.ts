import GlyphsConsumer from '../../android/text/TextShaper/GlyphsConsumer';
import CharSequence from '../../java/lang/CharSequence';
import TextPaint from '../../android/text/TextPaint';
import Class from '../../java/lang/Class';
import TextDirectionHeuristic from '../../android/text/TextDirectionHeuristic';
export default class TextShaper {
    public static class: Class<TextShaper>;
    static GlyphsConsumer: typeof GlyphsConsumer;
    public static shapeText(param0: CharSequence, param1: number, param2: number, param3: TextDirectionHeuristic, param4: TextPaint, param5: GlyphsConsumer): void;
}

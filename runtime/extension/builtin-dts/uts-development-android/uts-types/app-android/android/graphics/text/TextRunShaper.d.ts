import PositionedGlyphs from '../../../android/graphics/text/PositionedGlyphs';
import CharSequence from '../../../java/lang/CharSequence';
import Paint from '../../../android/graphics/Paint';
import Class from '../../../java/lang/Class';
export default class TextRunShaper {
    public static class: Class<TextRunShaper>;
    public static shapeTextRun(param0: string[], param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: boolean, param8: Paint): PositionedGlyphs;
    public static shapeTextRun(param0: CharSequence, param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: boolean, param8: Paint): PositionedGlyphs;
}

import ParagraphStyle from '../../../android/text/style/ParagraphStyle';
import CharSequence from '../../../java/lang/CharSequence';
import Canvas from '../../../android/graphics/Canvas';
import Paint from '../../../android/graphics/Paint';
import Class from '../../../java/lang/Class';
import Standard from '../../../android/text/style/LineBackgroundSpan/Standard';
export default interface LineBackgroundSpan extends ParagraphStyle {
    static Standard: typeof Standard;
    drawBackground(param0: Canvas, param1: Paint, param2: number, param3: number, param4: number, param5: number, param6: number, param7: CharSequence, param8: number, param9: number, param10: number): void;
}

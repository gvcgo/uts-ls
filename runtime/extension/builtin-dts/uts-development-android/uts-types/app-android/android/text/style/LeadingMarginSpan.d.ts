import ParagraphStyle from '../../../android/text/style/ParagraphStyle';
import CharSequence from '../../../java/lang/CharSequence';
import Layout from '../../../android/text/Layout';
import LeadingMarginSpan2 from '../../../android/text/style/LeadingMarginSpan/LeadingMarginSpan2';
import Canvas from '../../../android/graphics/Canvas';
import Paint from '../../../android/graphics/Paint';
import Class from '../../../java/lang/Class';
import Standard from '../../../android/text/style/LeadingMarginSpan/Standard';
export default interface LeadingMarginSpan extends ParagraphStyle {
    static LeadingMarginSpan2: typeof LeadingMarginSpan2;
    static Standard: typeof Standard;
    drawLeadingMargin(param0: Canvas, param1: Paint, param2: number, param3: number, param4: number, param5: number, param6: number, param7: CharSequence, param8: number, param9: number, param10: boolean, param11: Layout): void;
    getLeadingMargin(param0: boolean): number;
}

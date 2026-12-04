import CharSequence from '../../../java/lang/CharSequence';
import LineHeightSpan from '../../../android/text/style/LineHeightSpan';
import Drawable from '../../../android/graphics/drawable/Drawable';
import FontMetricsInt from '../../../android/graphics/Paint/FontMetricsInt';
import Layout from '../../../android/text/Layout';
import LeadingMarginSpan from '../../../android/text/style/LeadingMarginSpan';
import Canvas from '../../../android/graphics/Canvas';
import Paint from '../../../android/graphics/Paint';
import Class from '../../../java/lang/Class';
export default class DrawableMarginSpan implements LeadingMarginSpan, LineHeightSpan {
    public static class: Class<DrawableMarginSpan>;
    public constructor(param0: Drawable);
    public constructor(param0: Drawable, param1: number);
    public drawLeadingMargin(param0: Canvas, param1: Paint, param2: number, param3: number, param4: number, param5: number, param6: number, param7: CharSequence, param8: number, param9: number, param10: boolean, param11: Layout): void;
    public getLeadingMargin(param0: boolean): number;
    public chooseHeight(param0: CharSequence, param1: number, param2: number, param3: number, param4: number, param5: FontMetricsInt): void;
}

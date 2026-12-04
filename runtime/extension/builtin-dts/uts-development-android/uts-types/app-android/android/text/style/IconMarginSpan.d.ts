import CharSequence from '../../../java/lang/CharSequence';
import LineHeightSpan from '../../../android/text/style/LineHeightSpan';
import FontMetricsInt from '../../../android/graphics/Paint/FontMetricsInt';
import Layout from '../../../android/text/Layout';
import Bitmap from '../../../android/graphics/Bitmap';
import LeadingMarginSpan from '../../../android/text/style/LeadingMarginSpan';
import Canvas from '../../../android/graphics/Canvas';
import Paint from '../../../android/graphics/Paint';
import Class from '../../../java/lang/Class';
export default class IconMarginSpan implements LeadingMarginSpan, LineHeightSpan {
    public static class: Class<IconMarginSpan>;
    public constructor(param0: Bitmap);
    public constructor(param0: Bitmap, param1: number);
    public drawLeadingMargin(param0: Canvas, param1: Paint, param2: number, param3: number, param4: number, param5: number, param6: number, param7: CharSequence, param8: number, param9: number, param10: boolean, param11: Layout): void;
    public getLeadingMargin(param0: boolean): number;
    public chooseHeight(param0: CharSequence, param1: number, param2: number, param3: number, param4: number, param5: FontMetricsInt): void;
}

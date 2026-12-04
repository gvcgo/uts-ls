import CharSequence from '../../../java/lang/CharSequence';
import Canvas from '../../../android/graphics/Canvas';
import Paint from '../../../android/graphics/Paint';
import Class from '../../../java/lang/Class';
import ReplacementSpan from '../../../android/text/style/ReplacementSpan';
import Drawable from '../../../android/graphics/drawable/Drawable';
import FontMetricsInt from '../../../android/graphics/Paint/FontMetricsInt';
export default class DynamicDrawableSpan extends ReplacementSpan {
    public static class: Class<DynamicDrawableSpan>;
    protected mVerticalAlignment: number;
    public static ALIGN_BASELINE: number;
    public static ALIGN_CENTER: number;
    public static ALIGN_BOTTOM: number;
    protected constructor(param0: number);
    public constructor();
    public getVerticalAlignment(): number;
    public draw(param0: Canvas, param1: CharSequence, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: Paint): void;
    public getDrawable(): Drawable;
    public getSize(param0: Paint, param1: CharSequence, param2: number, param3: number, param4: FontMetricsInt): number;
}

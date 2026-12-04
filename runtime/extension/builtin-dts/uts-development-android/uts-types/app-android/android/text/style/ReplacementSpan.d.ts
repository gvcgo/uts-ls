import CharSequence from '../../../java/lang/CharSequence';
import TextPaint from '../../../android/text/TextPaint';
import MetricAffectingSpan from '../../../android/text/style/MetricAffectingSpan';
import Canvas from '../../../android/graphics/Canvas';
import Paint from '../../../android/graphics/Paint';
import Class from '../../../java/lang/Class';
import FontMetricsInt from '../../../android/graphics/Paint/FontMetricsInt';
export default class ReplacementSpan extends MetricAffectingSpan {
    public static class: Class<ReplacementSpan>;
    public constructor();
    public updateDrawState(param0: TextPaint): void;
    public draw(param0: Canvas, param1: CharSequence, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: Paint): void;
    public getContentDescription(): CharSequence;
    public setContentDescription(param0: CharSequence): void;
    public updateMeasureState(param0: TextPaint): void;
    public getSize(param0: Paint, param1: CharSequence, param2: number, param3: number, param4: FontMetricsInt): number;
}

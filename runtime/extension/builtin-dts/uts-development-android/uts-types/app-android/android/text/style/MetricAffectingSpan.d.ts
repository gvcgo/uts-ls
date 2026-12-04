import UpdateLayout from '../../../android/text/style/UpdateLayout';
import TextPaint from '../../../android/text/TextPaint';
import CharacterStyle from '../../../android/text/style/CharacterStyle';
import Class from '../../../java/lang/Class';
export default class MetricAffectingSpan extends CharacterStyle implements UpdateLayout {
    public static class: Class<MetricAffectingSpan>;
    public constructor();
    public updateMeasureState(param0: TextPaint): void;
    public getUnderlying(): MetricAffectingSpan;
    public getUnderlying(): CharacterStyle;
}

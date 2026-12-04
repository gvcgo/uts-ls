import TextPaint from '../../../../android/text/TextPaint';
import MetricAffectingSpan from '../../../../android/text/style/MetricAffectingSpan';
import Class from '../../../../java/lang/Class';
export default class WXCustomStyleSpan extends MetricAffectingSpan {
    public static class: Class<WXCustomStyleSpan>;
    public constructor(param0: number, param1: number, param2: string);
    public getFontFamily(): string;
    public updateDrawState(param0: TextPaint): void;
    public getStyle(): number;
    public getWeight(): number;
    public updateMeasureState(param0: TextPaint): void;
}

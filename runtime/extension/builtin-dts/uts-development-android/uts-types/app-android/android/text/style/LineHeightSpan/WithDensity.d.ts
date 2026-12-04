import CharSequence from '../../../../java/lang/CharSequence';
import TextPaint from '../../../../android/text/TextPaint';
import LineHeightSpan from '../../../../android/text/style/LineHeightSpan';
import Class from '../../../../java/lang/Class';
import FontMetricsInt from '../../../../android/graphics/Paint/FontMetricsInt';
export default interface WithDensity extends LineHeightSpan {
    chooseHeight(param0: CharSequence, param1: number, param2: number, param3: number, param4: number, param5: FontMetricsInt, param6: TextPaint): void;
}

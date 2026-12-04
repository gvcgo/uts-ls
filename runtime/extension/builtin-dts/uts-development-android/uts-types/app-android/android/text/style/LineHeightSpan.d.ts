import Standard from '../../../android/text/style/LineHeightSpan/Standard';
import WithDensity from '../../../android/text/style/LineHeightSpan/WithDensity';
import ParagraphStyle from '../../../android/text/style/ParagraphStyle';
import CharSequence from '../../../java/lang/CharSequence';
import WrapTogetherSpan from '../../../android/text/style/WrapTogetherSpan';
import Class from '../../../java/lang/Class';
import FontMetricsInt from '../../../android/graphics/Paint/FontMetricsInt';
export default interface LineHeightSpan extends ParagraphStyle, WrapTogetherSpan {
    static Standard: typeof Standard;
    static WithDensity: typeof WithDensity;
    chooseHeight(param0: CharSequence, param1: number, param2: number, param3: number, param4: number, param5: FontMetricsInt): void;
}

import CharSequence from '../../../../java/lang/CharSequence';
import LineHeightSpan from '../../../../android/text/style/LineHeightSpan';
import Class from '../../../../java/lang/Class';
import FontMetricsInt from '../../../../android/graphics/Paint/FontMetricsInt';
export default class WXLineHeightSpan implements LineHeightSpan {
    public static class: Class<WXLineHeightSpan>;
    public constructor(param0: number);
    public chooseHeight(param0: CharSequence, param1: number, param2: number, param3: number, param4: number, param5: FontMetricsInt): void;
}

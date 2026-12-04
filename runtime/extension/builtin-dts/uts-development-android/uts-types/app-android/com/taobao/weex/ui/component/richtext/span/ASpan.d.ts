import TextPaint from '../../../../../../../android/text/TextPaint';
import View from '../../../../../../../android/view/View';
import Class from '../../../../../../../java/lang/Class';
import ClickableSpan from '../../../../../../../android/text/style/ClickableSpan';
export default class ASpan extends ClickableSpan {
    public static class: Class<ASpan>;
    public constructor(param0: string, param1: string);
    public updateDrawState(param0: TextPaint): void;
    public onClick(param0: View): void;
}

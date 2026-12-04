import UpdateAppearance from '../../../android/text/style/UpdateAppearance';
import TextPaint from '../../../android/text/TextPaint';
import View from '../../../android/view/View';
import CharacterStyle from '../../../android/text/style/CharacterStyle';
import Class from '../../../java/lang/Class';
export default class ClickableSpan extends CharacterStyle implements UpdateAppearance {
    public static class: Class<ClickableSpan>;
    public constructor();
    public updateDrawState(param0: TextPaint): void;
    public onClick(param0: View): void;
}

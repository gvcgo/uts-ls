import { WXTextDecoration } from '../../../../com/taobao/weex/ui/component/WXTextDecoration';
import UpdateAppearance from '../../../../android/text/style/UpdateAppearance';
import TextPaint from '../../../../android/text/TextPaint';
import CharacterStyle from '../../../../android/text/style/CharacterStyle';
import Class from '../../../../java/lang/Class';
export default class TextDecorationSpan extends CharacterStyle implements UpdateAppearance {
    public static class: Class<TextDecorationSpan>;
    public constructor(param0: WXTextDecoration);
    public updateDrawState(param0: TextPaint): void;
}

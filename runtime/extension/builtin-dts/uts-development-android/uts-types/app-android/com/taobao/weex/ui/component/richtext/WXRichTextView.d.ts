import Context from '../../../../../../android/content/Context';
import Layout from '../../../../../../android/text/Layout';
import MotionEvent from '../../../../../../android/view/MotionEvent';
import Spannable from '../../../../../../android/text/Spannable';
import Class from '../../../../../../java/lang/Class';
import WXTextView from '../../../../../../com/taobao/weex/ui/view/WXTextView';
import Drawable from '../../../../../../android/graphics/drawable/Drawable';
export default class WXRichTextView extends WXTextView {
    public static class: Class<WXRichTextView>;
    public constructor(param0: Context);
    protected verifyDrawable(param0: Drawable): boolean;
    public onTouchEvent(param0: MotionEvent): boolean;
    public setTextLayout(param0: Layout): void;
}

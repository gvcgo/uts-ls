import Context from '../../../../android/content/Context';
import TextView from '../../../../android/widget/TextView';
import AttributeSet from '../../../../android/util/AttributeSet';
import MotionEvent from '../../../../android/view/MotionEvent';
import Class from '../../../../java/lang/Class';
export default class TextViewButton extends TextView {
    public static class: Class<TextViewButton>;
    public constructor(param0: Context, param1: AttributeSet);
    public onTouchEvent(param0: MotionEvent): boolean;
}

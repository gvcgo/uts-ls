import Context from '../../android/content/Context';
import ImageButton from '../../android/widget/ImageButton';
import KeyEvent from '../../android/view/KeyEvent';
import CharSequence from '../../java/lang/CharSequence';
import AttributeSet from '../../android/util/AttributeSet';
import MotionEvent from '../../android/view/MotionEvent';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import OnLongClickListener from '../../android/view/View/OnLongClickListener';
export default class ZoomButton extends ImageButton implements OnLongClickListener {
    public static class: Class<ZoomButton>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public onKeyUp(param0: number, param1: KeyEvent): boolean;
    public onLongClick(param0: View): boolean;
    public dispatchUnhandledMove(param0: View, param1: number): boolean;
    public setEnabled(param0: boolean): void;
    public getAccessibilityClassName(): CharSequence;
    public onTouchEvent(param0: MotionEvent): boolean;
    public setZoomSpeed(param0: number): void;
}

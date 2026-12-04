import Context from '../../android/content/Context';
import LinearLayout from '../../android/widget/LinearLayout';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import MotionEvent from '../../android/view/MotionEvent';
import Class from '../../java/lang/Class';
import OnClickListener from '../../android/view/View/OnClickListener';
export default class ZoomControls extends LinearLayout {
    public static class: Class<ZoomControls>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet);
    public setOnZoomInClickListener(param0: OnClickListener): void;
    public setIsZoomOutEnabled(param0: boolean): void;
    public hasFocus(): boolean;
    public hide(): void;
    public setIsZoomInEnabled(param0: boolean): void;
    public setOnZoomOutClickListener(param0: OnClickListener): void;
    public show(): void;
    public getAccessibilityClassName(): CharSequence;
    public setZoomSpeed(param0: number): void;
    public onTouchEvent(param0: MotionEvent): boolean;
}

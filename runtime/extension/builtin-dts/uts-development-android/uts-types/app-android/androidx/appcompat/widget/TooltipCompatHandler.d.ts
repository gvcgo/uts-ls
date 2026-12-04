import OnAttachStateChangeListener from '../../../android/view/View/OnAttachStateChangeListener';
import CharSequence from '../../../java/lang/CharSequence';
import TooltipPopup from '../../../androidx/appcompat/widget/TooltipPopup';
import OnHoverListener from '../../../android/view/View/OnHoverListener';
import Runnable from '../../../java/lang/Runnable';
import MotionEvent from '../../../android/view/MotionEvent';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import OnLongClickListener from '../../../android/view/View/OnLongClickListener';
export default class TooltipCompatHandler implements OnLongClickListener, OnHoverListener, OnAttachStateChangeListener {
    public static class: Class<TooltipCompatHandler>;
    public hide(): void;
    public onHover(param0: View, param1: MotionEvent): boolean;
    public show(param0: boolean): void;
    public onViewDetachedFromWindow(param0: View): void;
    public onLongClick(param0: View): boolean;
    public onViewAttachedToWindow(param0: View): void;
    public static setTooltipText(param0: View, param1: CharSequence): void;
}

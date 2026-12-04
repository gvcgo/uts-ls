import OnTouchListener from '../../../android/view/View/OnTouchListener';
import OnAttachStateChangeListener from '../../../android/view/View/OnAttachStateChangeListener';
import ShowableListMenu from '../../../androidx/appcompat/view/menu/ShowableListMenu';
import MotionEvent from '../../../android/view/MotionEvent';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default class ForwardingListener implements OnTouchListener, OnAttachStateChangeListener {
    public static class: Class<ForwardingListener>;
    public mSrc: View;
    public constructor(param0: View);
    public onTouch(param0: View, param1: MotionEvent): boolean;
    public getPopup(): ShowableListMenu;
    protected onForwardingStarted(): boolean;
    public onLongPress(): void;
    public onViewDetachedFromWindow(param0: View): void;
    protected onForwardingStopped(): boolean;
    public onViewAttachedToWindow(param0: View): void;
}

import OnAttachStateChangeListener from '../../../android/view/View/OnAttachStateChangeListener';
import OnPreDrawListener from '../../../android/view/ViewTreeObserver/OnPreDrawListener';
import View from '../../../android/view/View';
import ViewTreeObserver from '../../../android/view/ViewTreeObserver';
import Class from '../../../java/lang/Class';
import Runnable from '../../../java/lang/Runnable';
export default class OneShotPreDrawListener implements OnPreDrawListener, OnAttachStateChangeListener {
    public static class: Class<OneShotPreDrawListener>;
    public onViewAttachedToWindow(param0: View): void;
    public onViewDetachedFromWindow(param0: View): void;
    public removeListener(): void;
    public onPreDraw(): boolean;
    public static add(param0: View, param1: Runnable): OneShotPreDrawListener;
}

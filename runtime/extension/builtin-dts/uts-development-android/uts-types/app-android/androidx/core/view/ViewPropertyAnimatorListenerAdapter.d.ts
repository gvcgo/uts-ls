import ViewPropertyAnimatorListener from '../../../androidx/core/view/ViewPropertyAnimatorListener';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default class ViewPropertyAnimatorListenerAdapter implements ViewPropertyAnimatorListener {
    public static class: Class<ViewPropertyAnimatorListenerAdapter>;
    public constructor();
    public onAnimationEnd(param0: View): void;
    public onAnimationStart(param0: View): void;
    public onAnimationCancel(param0: View): void;
}

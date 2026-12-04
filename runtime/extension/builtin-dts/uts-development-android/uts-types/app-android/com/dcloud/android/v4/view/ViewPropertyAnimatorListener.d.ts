import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
export default interface ViewPropertyAnimatorListener {
    onAnimationEnd(param0: View): void;
    onAnimationStart(param0: View): void;
    onAnimationCancel(param0: View): void;
}

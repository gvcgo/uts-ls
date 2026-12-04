import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface OnAttachStateChangeListener {
    onViewAttachedToWindow(param0: View): void;
    onViewDetachedFromWindow(param0: View): void;
}

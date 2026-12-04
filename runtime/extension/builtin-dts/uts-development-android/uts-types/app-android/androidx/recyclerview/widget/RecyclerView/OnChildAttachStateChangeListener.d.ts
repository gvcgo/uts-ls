import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
export default interface OnChildAttachStateChangeListener {
    onChildViewDetachedFromWindow(param0: View): void;
    onChildViewAttachedToWindow(param0: View): void;
}

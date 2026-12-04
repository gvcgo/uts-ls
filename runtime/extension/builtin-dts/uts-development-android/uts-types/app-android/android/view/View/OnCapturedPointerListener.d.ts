import MotionEvent from '../../../android/view/MotionEvent';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default interface OnCapturedPointerListener {
    onCapturedPointer(param0: View, param1: MotionEvent): boolean;
}

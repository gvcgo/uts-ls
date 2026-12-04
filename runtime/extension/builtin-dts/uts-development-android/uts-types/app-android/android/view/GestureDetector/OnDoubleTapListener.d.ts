import MotionEvent from '../../../android/view/MotionEvent';
import Class from '../../../java/lang/Class';
export default interface OnDoubleTapListener {
    onDoubleTap(param0: MotionEvent): boolean;
    onDoubleTapEvent(param0: MotionEvent): boolean;
    onSingleTapConfirmed(param0: MotionEvent): boolean;
}

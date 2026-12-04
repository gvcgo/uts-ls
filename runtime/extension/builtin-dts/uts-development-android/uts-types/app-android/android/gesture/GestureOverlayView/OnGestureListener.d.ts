import MotionEvent from '../../../android/view/MotionEvent';
import Class from '../../../java/lang/Class';
import GestureOverlayView from '../../../android/gesture/GestureOverlayView';
export default interface OnGestureListener {
    onGesture(param0: GestureOverlayView, param1: MotionEvent): void;
    onGestureEnded(param0: GestureOverlayView, param1: MotionEvent): void;
    onGestureStarted(param0: GestureOverlayView, param1: MotionEvent): void;
    onGestureCancelled(param0: GestureOverlayView, param1: MotionEvent): void;
}

import Class from '../../../java/lang/Class';
import GestureOverlayView from '../../../android/gesture/GestureOverlayView';
import Gesture from '../../../android/gesture/Gesture';
export default interface OnGesturePerformedListener {
    onGesturePerformed(param0: GestureOverlayView, param1: Gesture): void;
}

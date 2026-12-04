import Class from '../../../java/lang/Class';
import GestureOverlayView from '../../../android/gesture/GestureOverlayView';
export default interface OnGesturingListener {
    onGesturingEnded(param0: GestureOverlayView): void;
    onGesturingStarted(param0: GestureOverlayView): void;
}

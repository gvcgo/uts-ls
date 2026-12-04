import MotionEvent from '../../../android/view/MotionEvent';
import Class from '../../../java/lang/Class';
export default interface OnGestureListener {
    onDown(param0: MotionEvent): boolean;
    onScroll(param0: MotionEvent, param1: MotionEvent, param2: number, param3: number): boolean;
    onFling(param0: MotionEvent, param1: MotionEvent, param2: number, param3: number): boolean;
    onShowPress(param0: MotionEvent): void;
    onLongPress(param0: MotionEvent): void;
    onSingleTapUp(param0: MotionEvent): boolean;
}

import MotionEvent from '../../../android/view/MotionEvent';
import OnDoubleTapListener from '../../../android/view/GestureDetector/OnDoubleTapListener';
import Class from '../../../java/lang/Class';
import OnGestureListener from '../../../android/view/GestureDetector/OnGestureListener';
import OnContextClickListener from '../../../android/view/GestureDetector/OnContextClickListener';
export default class SimpleOnGestureListener implements OnGestureListener, OnDoubleTapListener, OnContextClickListener {
    public static class: Class<SimpleOnGestureListener>;
    public constructor();
    public onDoubleTap(param0: MotionEvent): boolean;
    public onDown(param0: MotionEvent): boolean;
    public onContextClick(param0: MotionEvent): boolean;
    public onScroll(param0: MotionEvent, param1: MotionEvent, param2: number, param3: number): boolean;
    public onFling(param0: MotionEvent, param1: MotionEvent, param2: number, param3: number): boolean;
    public onDoubleTapEvent(param0: MotionEvent): boolean;
    public onShowPress(param0: MotionEvent): void;
    public onLongPress(param0: MotionEvent): void;
    public onSingleTapUp(param0: MotionEvent): boolean;
    public onSingleTapConfirmed(param0: MotionEvent): boolean;
}

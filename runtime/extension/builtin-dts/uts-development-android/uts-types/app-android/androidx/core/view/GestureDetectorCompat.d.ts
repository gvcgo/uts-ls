import Context from '../../../android/content/Context';
import MotionEvent from '../../../android/view/MotionEvent';
import Handler from '../../../android/os/Handler';
import OnDoubleTapListener from '../../../android/view/GestureDetector/OnDoubleTapListener';
import Class from '../../../java/lang/Class';
import OnGestureListener from '../../../android/view/GestureDetector/OnGestureListener';
import GestureDetectorCompatImpl from '../../../androidx/core/view/GestureDetectorCompat/GestureDetectorCompatImpl';
export default class GestureDetectorCompat {
    public static class: Class<GestureDetectorCompat>;
    public constructor(param0: Context, param1: OnGestureListener, param2: Handler);
    public constructor(param0: Context, param1: OnGestureListener);
    public setOnDoubleTapListener(param0: OnDoubleTapListener): void;
    public isLongpressEnabled(): boolean;
    public setIsLongpressEnabled(param0: boolean): void;
    public onTouchEvent(param0: MotionEvent): boolean;
}

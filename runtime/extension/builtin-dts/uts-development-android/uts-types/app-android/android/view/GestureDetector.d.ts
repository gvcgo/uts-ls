import Context from '../../android/content/Context';
import MotionEvent from '../../android/view/MotionEvent';
import Handler from '../../android/os/Handler';
import OnDoubleTapListener from '../../android/view/GestureDetector/OnDoubleTapListener';
import Class from '../../java/lang/Class';
import SimpleOnGestureListener from '../../android/view/GestureDetector/SimpleOnGestureListener';
import OnGestureListener from '../../android/view/GestureDetector/OnGestureListener';
import OnContextClickListener from '../../android/view/GestureDetector/OnContextClickListener';
export default class GestureDetector {
    public static class: Class<GestureDetector>;
    static OnGestureListener: typeof OnGestureListener;
    static OnContextClickListener: typeof OnContextClickListener;
    static SimpleOnGestureListener: typeof SimpleOnGestureListener;
    static OnDoubleTapListener: typeof OnDoubleTapListener;
    public constructor(param0: Context, param1: OnGestureListener, param2: Handler);
    public constructor(param0: Context, param1: OnGestureListener);
    public constructor(param0: Context, param1: OnGestureListener, param2: Handler, param3: boolean);
    public constructor(param0: OnGestureListener);
    public constructor(param0: OnGestureListener, param1: Handler);
    public isLongpressEnabled(): boolean;
    public onGenericMotionEvent(param0: MotionEvent): boolean;
    public setOnDoubleTapListener(param0: OnDoubleTapListener): void;
    public setContextClickListener(param0: OnContextClickListener): void;
    public setIsLongpressEnabled(param0: boolean): void;
    public onTouchEvent(param0: MotionEvent): boolean;
}

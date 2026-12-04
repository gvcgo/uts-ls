import Context from '../../../../../android/content/Context';
import OnGestureListener from '../../../../../com/dcloud/android/widget/photoview/OnGestureListener';
import VelocityTracker from '../../../../../android/view/VelocityTracker';
import MotionEvent from '../../../../../android/view/MotionEvent';
import Class from '../../../../../java/lang/Class';
import ScaleGestureDetector from '../../../../../android/view/ScaleGestureDetector';
export default class CustomGestureDetector {
    public static class: Class<CustomGestureDetector>;
    public constructor(param0: Context, param1: OnGestureListener);
    public isScaling(): boolean;
    public isDragging(): boolean;
    public onTouchEvent(param0: MotionEvent): boolean;
}

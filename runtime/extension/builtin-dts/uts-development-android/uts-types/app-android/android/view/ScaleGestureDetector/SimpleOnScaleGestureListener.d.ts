import OnScaleGestureListener from '../../../android/view/ScaleGestureDetector/OnScaleGestureListener';
import Class from '../../../java/lang/Class';
import ScaleGestureDetector from '../../../android/view/ScaleGestureDetector';
export default class SimpleOnScaleGestureListener implements OnScaleGestureListener {
    public static class: Class<SimpleOnScaleGestureListener>;
    public constructor();
    public onScaleEnd(param0: ScaleGestureDetector): void;
    public onScale(param0: ScaleGestureDetector): boolean;
    public onScaleBegin(param0: ScaleGestureDetector): boolean;
}

import Class from '../../../java/lang/Class';
import ScaleGestureDetector from '../../../android/view/ScaleGestureDetector';
export default interface OnScaleGestureListener {
    onScaleEnd(param0: ScaleGestureDetector): void;
    onScale(param0: ScaleGestureDetector): boolean;
    onScaleBegin(param0: ScaleGestureDetector): boolean;
}

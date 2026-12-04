import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import ScaleGestureDetector from '../../../android/view/ScaleGestureDetector';
export default class ScaleGestureDetectorCompat {
    public static class: Class<ScaleGestureDetectorCompat>;
    public static setQuickScaleEnabled(param0: Object, param1: boolean): void;
    public static isQuickScaleEnabled(param0: Object): boolean;
    public static isQuickScaleEnabled(param0: ScaleGestureDetector): boolean;
    public static setQuickScaleEnabled(param0: ScaleGestureDetector, param1: boolean): void;
}

import MotionEvent from '../../../../../android/view/MotionEvent';
import Class from '../../../../../java/lang/Class';
export default class MotionEventCompatEclair {
    public static class: Class<MotionEventCompatEclair>;
    public constructor();
    public static getY(param0: MotionEvent, param1: number): number;
    public static getPointerId(param0: MotionEvent, param1: number): number;
    public static getX(param0: MotionEvent, param1: number): number;
    public static getPointerCount(param0: MotionEvent): number;
    public static findPointerIndex(param0: MotionEvent, param1: number): number;
}

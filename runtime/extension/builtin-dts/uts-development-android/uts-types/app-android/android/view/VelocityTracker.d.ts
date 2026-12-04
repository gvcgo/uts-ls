import MotionEvent from '../../android/view/MotionEvent';
import Class from '../../java/lang/Class';
export default class VelocityTracker {
    public static class: Class<VelocityTracker>;
    public recycle(): void;
    protected finalize(): void;
    public addMovement(param0: MotionEvent): void;
    public getXVelocity(param0: number): number;
    public computeCurrentVelocity(param0: number): void;
    public getYVelocity(): number;
    public clear(): void;
    public computeCurrentVelocity(param0: number, param1: number): void;
    public getXVelocity(): number;
    public getYVelocity(param0: number): number;
    public static obtain(): VelocityTracker;
}

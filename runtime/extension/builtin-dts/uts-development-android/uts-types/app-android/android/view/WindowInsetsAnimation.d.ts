import Interpolator from '../../android/view/animation/Interpolator';
import Callback from '../../android/view/WindowInsetsAnimation/Callback';
import Class from '../../java/lang/Class';
import Bounds from '../../android/view/WindowInsetsAnimation/Bounds';
export default class WindowInsetsAnimation {
    public static class: Class<WindowInsetsAnimation>;
    static Callback: typeof Callback;
    static Bounds: typeof Bounds;
    public constructor(param0: number, param1: Interpolator, param2: number);
    public getFraction(): number;
    public getInterpolatedFraction(): number;
    public getInterpolator(): Interpolator;
    public getDurationMillis(): number;
    public getAlpha(): number;
    public setAlpha(param0: number): void;
    public setFraction(param0: number): void;
    public getTypeMask(): number;
}

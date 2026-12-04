import Impl from '../../../androidx/core/view/WindowInsetsAnimationCompat/Impl';
import Interpolator from '../../../android/view/animation/Interpolator';
import Callback from '../../../androidx/core/view/WindowInsetsAnimationCompat/Callback';
import WindowInsetsAnimation from '../../../android/view/WindowInsetsAnimation';
import BoundsCompat from '../../../androidx/core/view/WindowInsetsAnimationCompat/BoundsCompat';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default class WindowInsetsAnimationCompat {
    public static class: Class<WindowInsetsAnimationCompat>;
    static BoundsCompat: typeof BoundsCompat;
    static Callback: typeof Callback;
    public constructor(param0: number, param1: Interpolator, param2: number);
    public getInterpolatedFraction(): number;
    public setAlpha(param0: number): void;
    public getTypeMask(): number;
    public getFraction(): number;
    public getInterpolator(): Interpolator;
    public getDurationMillis(): number;
    public getAlpha(): number;
    public setFraction(param0: number): void;
    public static setCallback(param0: View, param1: Callback): void;
    public static toWindowInsetsAnimationCompat(param0: WindowInsetsAnimation): WindowInsetsAnimationCompat;
}

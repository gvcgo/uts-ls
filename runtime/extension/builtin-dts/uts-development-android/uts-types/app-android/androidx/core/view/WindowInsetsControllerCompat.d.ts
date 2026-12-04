import Interpolator from '../../../android/view/animation/Interpolator';
import OnControllableInsetsChangedListener from '../../../androidx/core/view/WindowInsetsControllerCompat/OnControllableInsetsChangedListener';
import CancellationSignal from '../../../android/os/CancellationSignal';
import WindowInsetsController from '../../../android/view/WindowInsetsController';
import Impl from '../../../androidx/core/view/WindowInsetsControllerCompat/Impl';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Window from '../../../android/view/Window';
import WindowInsetsAnimationControlListenerCompat from '../../../androidx/core/view/WindowInsetsAnimationControlListenerCompat';
export default class WindowInsetsControllerCompat {
    public static class: Class<WindowInsetsControllerCompat>;
    public static BEHAVIOR_SHOW_BARS_BY_SWIPE: number;
    public static BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE: number;
    public static BEHAVIOR_SHOW_BARS_BY_TOUCH: number;
    static OnControllableInsetsChangedListener: typeof OnControllableInsetsChangedListener;
    public constructor(param0: Window, param1: View);
    public setAppearanceLightNavigationBars(param0: boolean): void;
    public isAppearanceLightNavigationBars(): boolean;
    public hide(param0: number): void;
    public setAppearanceLightStatusBars(param0: boolean): void;
    public getSystemBarsBehavior(): number;
    public controlWindowInsetsAnimation(param0: number, param1: number, param2: Interpolator, param3: CancellationSignal, param4: WindowInsetsAnimationControlListenerCompat): void;
    public show(param0: number): void;
    public isAppearanceLightStatusBars(): boolean;
    public setSystemBarsBehavior(param0: number): void;
    public addOnControllableInsetsChangedListener(param0: OnControllableInsetsChangedListener): void;
    public removeOnControllableInsetsChangedListener(param0: OnControllableInsetsChangedListener): void;
    public static toWindowInsetsControllerCompat(param0: WindowInsetsController): WindowInsetsControllerCompat;
}

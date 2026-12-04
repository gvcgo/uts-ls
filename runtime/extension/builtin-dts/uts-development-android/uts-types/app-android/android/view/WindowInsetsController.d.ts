import Interpolator from '../../android/view/animation/Interpolator';
import OnControllableInsetsChangedListener from '../../android/view/WindowInsetsController/OnControllableInsetsChangedListener';
import CancellationSignal from '../../android/os/CancellationSignal';
import Class from '../../java/lang/Class';
import WindowInsetsAnimationControlListener from '../../android/view/WindowInsetsAnimationControlListener';
export default interface WindowInsetsController {
    static APPEARANCE_LIGHT_NAVIGATION_BARS: number;
    static BEHAVIOR_DEFAULT: number;
    static BEHAVIOR_SHOW_BARS_BY_SWIPE: number;
    static APPEARANCE_LIGHT_STATUS_BARS: number;
    static BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE: number;
    static BEHAVIOR_SHOW_BARS_BY_TOUCH: number;
    static OnControllableInsetsChangedListener: typeof OnControllableInsetsChangedListener;
    controlWindowInsetsAnimation(param0: number, param1: number, param2: Interpolator, param3: CancellationSignal, param4: WindowInsetsAnimationControlListener): void;
    hide(param0: number): void;
    getSystemBarsAppearance(): number;
    getSystemBarsBehavior(): number;
    setSystemBarsAppearance(param0: number, param1: number): void;
    removeOnControllableInsetsChangedListener(param0: OnControllableInsetsChangedListener): void;
    show(param0: number): void;
    setSystemBarsBehavior(param0: number): void;
    addOnControllableInsetsChangedListener(param0: OnControllableInsetsChangedListener): void;
}

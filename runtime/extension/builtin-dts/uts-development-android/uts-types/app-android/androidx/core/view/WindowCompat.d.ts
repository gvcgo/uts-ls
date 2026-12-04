import WindowInsetsControllerCompat from '../../../androidx/core/view/WindowInsetsControllerCompat';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import Window from '../../../android/view/Window';
export default class WindowCompat {
    public static class: Class<WindowCompat>;
    public static FEATURE_ACTION_BAR_OVERLAY: number;
    public static FEATURE_ACTION_BAR: number;
    public static FEATURE_ACTION_MODE_OVERLAY: number;
    public static setDecorFitsSystemWindows(param0: Window, param1: boolean): void;
    public static getInsetsController(param0: Window, param1: View): WindowInsetsControllerCompat;
    public static requireViewById<T>(param0: Window, param1: number): View;
}

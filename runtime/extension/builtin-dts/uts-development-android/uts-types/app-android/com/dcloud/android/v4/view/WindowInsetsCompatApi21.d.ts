import Rect from '../../../../../android/graphics/Rect';
import WindowInsets from '../../../../../android/view/WindowInsets';
import Class from '../../../../../java/lang/Class';
import WindowInsetsCompat from '../../../../../com/dcloud/android/v4/view/WindowInsetsCompat';
export default class WindowInsetsCompatApi21 extends WindowInsetsCompat {
    public static class: Class<WindowInsetsCompatApi21>;
    public constructor(param0: WindowInsets);
    public getSystemWindowInsetRight(): number;
    public getSystemWindowInsetBottom(): number;
    public hasStableInsets(): boolean;
    public getStableInsetRight(): number;
    public getStableInsetBottom(): number;
    public hasInsets(): boolean;
    public unwrap(): WindowInsets;
    public isRound(): boolean;
    public replaceSystemWindowInsets(param0: Rect): WindowInsetsCompat;
    public getSystemWindowInsetLeft(): number;
    public getStableInsetTop(): number;
    public consumeStableInsets(): WindowInsetsCompat;
    public replaceSystemWindowInsets(param0: number, param1: number, param2: number, param3: number): WindowInsetsCompat;
    public isConsumed(): boolean;
    public getStableInsetLeft(): number;
    public hasSystemWindowInsets(): boolean;
    public getSystemWindowInsetTop(): number;
    public consumeSystemWindowInsets(): WindowInsetsCompat;
}

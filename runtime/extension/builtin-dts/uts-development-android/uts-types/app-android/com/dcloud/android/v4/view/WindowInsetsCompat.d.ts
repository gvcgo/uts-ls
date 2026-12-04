import Rect from '../../../../../android/graphics/Rect';
import Class from '../../../../../java/lang/Class';
export default class WindowInsetsCompat {
    public static class: Class<WindowInsetsCompat>;
    public constructor();
    public getSystemWindowInsetRight(): number;
    public getSystemWindowInsetBottom(): number;
    public hasStableInsets(): boolean;
    public getStableInsetRight(): number;
    public getStableInsetBottom(): number;
    public hasInsets(): boolean;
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

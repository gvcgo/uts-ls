import ColorStateList from '../../../android/content/res/ColorStateList';
import Context from '../../../android/content/Context';
import ThreadLocal from '../../../java/lang/ThreadLocal';
import TypedValue from '../../../android/util/TypedValue';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default class ThemeUtils {
    public static class: Class<ThemeUtils>;
    public static DISABLED_STATE_SET: number[];
    public static SELECTED_STATE_SET: number[];
    public static NOT_PRESSED_OR_FOCUSED_STATE_SET: number[];
    public static PRESSED_STATE_SET: number[];
    public static CHECKED_STATE_SET: number[];
    public static EMPTY_STATE_SET: number[];
    public static ACTIVATED_STATE_SET: number[];
    public static FOCUSED_STATE_SET: number[];
    public static getThemeAttrColorStateList(param0: Context, param1: number): ColorStateList;
    public static getDisabledThemeAttrColor(param0: Context, param1: number): number;
    public static createDisabledStateList(param0: number, param1: number): ColorStateList;
    public static getThemeAttrColor(param0: Context, param1: number, param2: number): number;
    public static checkAppCompatTheme(param0: View, param1: Context): void;
    public static getThemeAttrColor(param0: Context, param1: number): number;
}

import Context from '../../../../android/content/Context';
import Class from '../../../../java/lang/Class';
import Activity from '../../../../android/app/Activity';
export default class ScreenUtils {
    public static class: Class<ScreenUtils>;
    public static getBottomStatusHeight(param0: Context): number;
    public static getScreenWidth(param0: Context): number;
    public static getTitleHeight(param0: Activity): number;
    public static getDpi(param0: Context): number;
    public static px2sp(param0: Context, param1: number): number;
    public static px2dp(param0: Context, param1: number): number;
    public static getScreenHeight(param0: Context): number;
    public static dp2px(param0: Context, param1: number): number;
    public static isScreenOriatationPortrait(param0: Context): boolean;
    public static sp2px(param0: Context, param1: number): number;
}

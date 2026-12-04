import ColorStateList from '../../../../../android/content/res/ColorStateList';
import View from '../../../../../android/view/View';
import { Mode } from '../../../../../android/graphics/PorterDuff/Mode';
import Class from '../../../../../java/lang/Class';
import Field from '../../../../../java/lang/reflect/Field';
export default class ViewCompatBase {
    public static class: Class<ViewCompatBase>;
    public constructor();
    public static setBackgroundTintMode(param0: View, param1: Mode): void;
    public static isLaidOut(param0: View): boolean;
    public static getMinimumWidth(param0: View): number;
    public static getMinimumHeight(param0: View): number;
    public static getBackgroundTintList(param0: View): ColorStateList;
    public static setBackgroundTintList(param0: View, param1: ColorStateList): void;
    public static isAttachedToWindow(param0: View): boolean;
    public static getBackgroundTintMode(param0: View): Mode;
}

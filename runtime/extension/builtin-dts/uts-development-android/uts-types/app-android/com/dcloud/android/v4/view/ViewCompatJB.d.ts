import ViewParent from '../../../../../android/view/ViewParent';
import Bundle from '../../../../../android/os/Bundle';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import Runnable from '../../../../../java/lang/Runnable';
export default class ViewCompatJB {
    public static class: Class<ViewCompatJB>;
    public constructor();
    public static postOnAnimation(param0: View, param1: Runnable): void;
    public static requestApplyInsets(param0: View): void;
    public static getAccessibilityNodeProvider(param0: View): Object;
    public static getMinimumWidth(param0: View): number;
    public static performAccessibilityAction(param0: View, param1: number, param2: Bundle): boolean;
    public static hasTransientState(param0: View): boolean;
    public static getMinimumHeight(param0: View): number;
    public static getImportantForAccessibility(param0: View): number;
    public static setImportantForAccessibility(param0: View, param1: number): void;
    public static postOnAnimationDelayed(param0: View, param1: Runnable, param2: number): void;
    public static setHasTransientState(param0: View, param1: boolean): void;
    public static hasOverlappingRendering(param0: View): boolean;
    public static postInvalidateOnAnimation(param0: View, param1: number, param2: number, param3: number, param4: number): void;
    public static getParentForAccessibility(param0: View): ViewParent;
    public static getFitsSystemWindows(param0: View): boolean;
    public static postInvalidateOnAnimation(param0: View): void;
}

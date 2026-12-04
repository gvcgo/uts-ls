import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import AccessibilityEvent from '../../../../../android/view/accessibility/AccessibilityEvent';
export default class ViewCompatICS {
    public static class: Class<ViewCompatICS>;
    public constructor();
    public static setAccessibilityDelegate(param0: View, param1: Object): void;
    public static setFitsSystemWindows(param0: View, param1: boolean): void;
    public static canScrollHorizontally(param0: View, param1: number): boolean;
    public static onInitializeAccessibilityNodeInfo(param0: View, param1: Object): void;
    public static canScrollVertically(param0: View, param1: number): boolean;
    public static onPopulateAccessibilityEvent(param0: View, param1: AccessibilityEvent): void;
    public static onInitializeAccessibilityEvent(param0: View, param1: AccessibilityEvent): void;
}

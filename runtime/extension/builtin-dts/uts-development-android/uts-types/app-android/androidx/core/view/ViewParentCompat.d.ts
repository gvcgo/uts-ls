import ViewParent from '../../../android/view/ViewParent';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import AccessibilityEvent from '../../../android/view/accessibility/AccessibilityEvent';
export default class ViewParentCompat {
    public static class: Class<ViewParentCompat>;
    public static notifySubtreeAccessibilityStateChanged(param0: ViewParent, param1: View, param2: View, param3: number): void;
    public static onStopNestedScroll(param0: ViewParent, param1: View, param2: number): void;
    public static onNestedPreScroll(param0: ViewParent, param1: View, param2: number, param3: number, param4: number[]): void;
    public static onStartNestedScroll(param0: ViewParent, param1: View, param2: View, param3: number): boolean;
    public static onNestedScrollAccepted(param0: ViewParent, param1: View, param2: View, param3: number, param4: number): void;
    public static onNestedPreScroll(param0: ViewParent, param1: View, param2: number, param3: number, param4: number[], param5: number): void;
    public static onNestedFling(param0: ViewParent, param1: View, param2: number, param3: number, param4: boolean): boolean;
    public static onNestedScrollAccepted(param0: ViewParent, param1: View, param2: View, param3: number): void;
    public static onNestedScroll(param0: ViewParent, param1: View, param2: number, param3: number, param4: number, param5: number): void;
    public static onNestedPreFling(param0: ViewParent, param1: View, param2: number, param3: number): boolean;
    public static onNestedScroll(param0: ViewParent, param1: View, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number[]): void;
    public static onStartNestedScroll(param0: ViewParent, param1: View, param2: View, param3: number, param4: number): boolean;
    public static requestSendAccessibilityEvent(param0: ViewParent, param1: View, param2: AccessibilityEvent): boolean;
    public static onNestedScroll(param0: ViewParent, param1: View, param2: number, param3: number, param4: number, param5: number, param6: number): void;
    public static onStopNestedScroll(param0: ViewParent, param1: View): void;
}

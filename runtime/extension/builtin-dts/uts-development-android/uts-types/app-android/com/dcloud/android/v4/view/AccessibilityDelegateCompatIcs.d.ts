import AccessibilityDelegateBridge from '../../../../../com/dcloud/android/v4/view/AccessibilityDelegateCompatIcs/AccessibilityDelegateBridge';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import AccessibilityEvent from '../../../../../android/view/accessibility/AccessibilityEvent';
import ViewGroup from '../../../../../android/view/ViewGroup';
export default class AccessibilityDelegateCompatIcs {
    public static class: Class<AccessibilityDelegateCompatIcs>;
    static AccessibilityDelegateBridge: typeof AccessibilityDelegateBridge;
    public constructor();
    public static newAccessibilityDelegateBridge(param0: AccessibilityDelegateBridge): Object;
    public static onInitializeAccessibilityNodeInfo(param0: Object, param1: View, param2: Object): void;
    public static dispatchPopulateAccessibilityEvent(param0: Object, param1: View, param2: AccessibilityEvent): boolean;
    public static onInitializeAccessibilityEvent(param0: Object, param1: View, param2: AccessibilityEvent): void;
    public static onPopulateAccessibilityEvent(param0: Object, param1: View, param2: AccessibilityEvent): void;
    public static sendAccessibilityEvent(param0: Object, param1: View, param2: number): void;
    public static onRequestSendAccessibilityEvent(param0: Object, param1: ViewGroup, param2: View, param3: AccessibilityEvent): boolean;
    public static newAccessibilityDelegateDefaultImpl(): Object;
    public static sendAccessibilityEventUnchecked(param0: Object, param1: View, param2: AccessibilityEvent): void;
}

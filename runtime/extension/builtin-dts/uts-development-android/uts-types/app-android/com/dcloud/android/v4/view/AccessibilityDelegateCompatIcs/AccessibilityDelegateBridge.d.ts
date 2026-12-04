import View from '../../../../../../android/view/View';
import Object from '../../../../../../java/lang/Object';
import Class from '../../../../../../java/lang/Class';
import AccessibilityEvent from '../../../../../../android/view/accessibility/AccessibilityEvent';
import ViewGroup from '../../../../../../android/view/ViewGroup';
export default interface AccessibilityDelegateBridge {
    dispatchPopulateAccessibilityEvent(param0: View, param1: AccessibilityEvent): boolean;
    onInitializeAccessibilityNodeInfo(param0: View, param1: Object): void;
    onPopulateAccessibilityEvent(param0: View, param1: AccessibilityEvent): void;
    sendAccessibilityEventUnchecked(param0: View, param1: AccessibilityEvent): void;
    onRequestSendAccessibilityEvent(param0: ViewGroup, param1: View, param2: AccessibilityEvent): boolean;
    sendAccessibilityEvent(param0: View, param1: number): void;
    onInitializeAccessibilityEvent(param0: View, param1: AccessibilityEvent): void;
}

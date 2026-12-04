import AccessibilityNodeInfoCompat from '../../../../../com/dcloud/android/v4/view/accessibility/AccessibilityNodeInfoCompat';
import Bundle from '../../../../../android/os/Bundle';
import ViewGroup from '../../../../../android/view/ViewGroup';
import AccessibilityDelegateImpl from '../../../../../com/dcloud/android/v4/view/AccessibilityDelegateCompat/AccessibilityDelegateImpl';
import AccessibilityNodeProviderCompat from '../../../../../com/dcloud/android/v4/view/accessibility/AccessibilityNodeProviderCompat';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import AccessibilityEvent from '../../../../../android/view/accessibility/AccessibilityEvent';
export default class AccessibilityDelegateCompat {
    public static class: Class<AccessibilityDelegateCompat>;
    public mBridge: Object;
    public constructor();
    public getAccessibilityNodeProvider(param0: View): AccessibilityNodeProviderCompat;
    public onInitializeAccessibilityNodeInfo(param0: View, param1: AccessibilityNodeInfoCompat): void;
    public performAccessibilityAction(param0: View, param1: number, param2: Bundle): boolean;
    public sendAccessibilityEvent(param0: View, param1: number): void;
    public onRequestSendAccessibilityEvent(param0: ViewGroup, param1: View, param2: AccessibilityEvent): boolean;
    public onInitializeAccessibilityEvent(param0: View, param1: AccessibilityEvent): void;
    public dispatchPopulateAccessibilityEvent(param0: View, param1: AccessibilityEvent): boolean;
    public sendAccessibilityEventUnchecked(param0: View, param1: AccessibilityEvent): void;
    public onPopulateAccessibilityEvent(param0: View, param1: AccessibilityEvent): void;
    public getBridge(): Object;
}

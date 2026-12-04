import Bundle from '../../../android/os/Bundle';
import AccessibilityDelegate from '../../../android/view/View/AccessibilityDelegate';
import ClickableSpan from '../../../android/text/style/ClickableSpan';
import ViewGroup from '../../../android/view/ViewGroup';
import List from '../../../java/util/List';
import AccessibilityNodeProviderCompat from '../../../androidx/core/view/accessibility/AccessibilityNodeProviderCompat';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import AccessibilityEvent from '../../../android/view/accessibility/AccessibilityEvent';
import AccessibilityNodeInfoCompat from '../../../androidx/core/view/accessibility/AccessibilityNodeInfoCompat';
export default class AccessibilityDelegateCompat {
    public static class: Class<AccessibilityDelegateCompat>;
    public constructor();
    public constructor(param0: AccessibilityDelegate);
    public performAccessibilityAction(param0: View, param1: number, param2: Bundle): boolean;
    public sendAccessibilityEvent(param0: View, param1: number): void;
    public onRequestSendAccessibilityEvent(param0: ViewGroup, param1: View, param2: AccessibilityEvent): boolean;
    public onInitializeAccessibilityEvent(param0: View, param1: AccessibilityEvent): void;
    public getBridge(): AccessibilityDelegate;
    public getAccessibilityNodeProvider(param0: View): AccessibilityNodeProviderCompat;
    public onInitializeAccessibilityNodeInfo(param0: View, param1: AccessibilityNodeInfoCompat): void;
    public dispatchPopulateAccessibilityEvent(param0: View, param1: AccessibilityEvent): boolean;
    public sendAccessibilityEventUnchecked(param0: View, param1: AccessibilityEvent): void;
    public onPopulateAccessibilityEvent(param0: View, param1: AccessibilityEvent): void;
    public static getActionList(param0: View): List<any>;
}

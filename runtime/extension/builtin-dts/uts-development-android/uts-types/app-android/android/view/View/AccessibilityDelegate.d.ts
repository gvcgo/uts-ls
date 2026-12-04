import AccessibilityNodeInfo from '../../../android/view/accessibility/AccessibilityNodeInfo';
import Bundle from '../../../android/os/Bundle';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import AccessibilityNodeProvider from '../../../android/view/accessibility/AccessibilityNodeProvider';
import AccessibilityEvent from '../../../android/view/accessibility/AccessibilityEvent';
import ViewGroup from '../../../android/view/ViewGroup';
export default class AccessibilityDelegate {
    public static class: Class<AccessibilityDelegate>;
    public constructor();
    public onInitializeAccessibilityNodeInfo(param0: View, param1: AccessibilityNodeInfo): void;
    public getAccessibilityNodeProvider(param0: View): AccessibilityNodeProvider;
    public dispatchPopulateAccessibilityEvent(param0: View, param1: AccessibilityEvent): boolean;
    public performAccessibilityAction(param0: View, param1: number, param2: Bundle): boolean;
    public sendAccessibilityEventUnchecked(param0: View, param1: AccessibilityEvent): void;
    public onPopulateAccessibilityEvent(param0: View, param1: AccessibilityEvent): void;
    public sendAccessibilityEvent(param0: View, param1: number): void;
    public onRequestSendAccessibilityEvent(param0: ViewGroup, param1: View, param2: AccessibilityEvent): boolean;
    public onInitializeAccessibilityEvent(param0: View, param1: AccessibilityEvent): void;
    public addExtraDataToAccessibilityNodeInfo(param0: View, param1: AccessibilityNodeInfo, param2: string, param3: Bundle): void;
}

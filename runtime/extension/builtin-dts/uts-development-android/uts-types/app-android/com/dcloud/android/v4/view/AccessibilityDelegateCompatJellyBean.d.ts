import AccessibilityDelegateBridgeJellyBean from '../../../../../com/dcloud/android/v4/view/AccessibilityDelegateCompatJellyBean/AccessibilityDelegateBridgeJellyBean';
import Bundle from '../../../../../android/os/Bundle';
import View from '../../../../../android/view/View';
import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
export default class AccessibilityDelegateCompatJellyBean {
    public static class: Class<AccessibilityDelegateCompatJellyBean>;
    static AccessibilityDelegateBridgeJellyBean: typeof AccessibilityDelegateBridgeJellyBean;
    public constructor();
    public static getAccessibilityNodeProvider(param0: Object, param1: View): Object;
    public static newAccessibilityDelegateBridge(param0: AccessibilityDelegateBridgeJellyBean): Object;
    public static performAccessibilityAction(param0: Object, param1: View, param2: number, param3: Bundle): boolean;
}

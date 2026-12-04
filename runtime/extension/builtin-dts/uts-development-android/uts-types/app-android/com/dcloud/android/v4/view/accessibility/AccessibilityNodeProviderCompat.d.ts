import AccessibilityNodeInfoCompat from '../../../../../../com/dcloud/android/v4/view/accessibility/AccessibilityNodeInfoCompat';
import AccessibilityNodeProviderImpl from '../../../../../../com/dcloud/android/v4/view/accessibility/AccessibilityNodeProviderCompat/AccessibilityNodeProviderImpl';
import List from '../../../../../../java/util/List';
import Bundle from '../../../../../../android/os/Bundle';
import Object from '../../../../../../java/lang/Object';
import Class from '../../../../../../java/lang/Class';
export default class AccessibilityNodeProviderCompat {
    public static class: Class<AccessibilityNodeProviderCompat>;
    public constructor(param0: Object);
    public constructor();
    public createAccessibilityNodeInfo(param0: number): AccessibilityNodeInfoCompat;
    public performAction(param0: number, param1: number, param2: Bundle): boolean;
    public findAccessibilityNodeInfosByText(param0: string, param1: number): List<any>;
    public getProvider(): Object;
    public findFocus(param0: number): AccessibilityNodeInfoCompat;
}

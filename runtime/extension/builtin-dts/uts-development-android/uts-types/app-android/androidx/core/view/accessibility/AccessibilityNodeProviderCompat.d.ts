import List from '../../../../java/util/List';
import Bundle from '../../../../android/os/Bundle';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import AccessibilityNodeInfoCompat from '../../../../androidx/core/view/accessibility/AccessibilityNodeInfoCompat';
export default class AccessibilityNodeProviderCompat {
    public static class: Class<AccessibilityNodeProviderCompat>;
    public static HOST_VIEW_ID: number;
    public constructor(param0: Object);
    public constructor();
    public performAction(param0: number, param1: number, param2: Bundle): boolean;
    public createAccessibilityNodeInfo(param0: number): AccessibilityNodeInfoCompat;
    public findAccessibilityNodeInfosByText(param0: string, param1: number): List<any>;
    public findFocus(param0: number): AccessibilityNodeInfoCompat;
    public getProvider(): Object;
    public addExtraDataToAccessibilityNodeInfo(param0: number, param1: AccessibilityNodeInfoCompat, param2: string, param3: Bundle): void;
}

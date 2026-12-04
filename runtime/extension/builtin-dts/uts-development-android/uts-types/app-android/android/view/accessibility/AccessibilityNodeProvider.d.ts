import AccessibilityNodeInfo from '../../../android/view/accessibility/AccessibilityNodeInfo';
import List from '../../../java/util/List';
import Bundle from '../../../android/os/Bundle';
import Class from '../../../java/lang/Class';
export default class AccessibilityNodeProvider {
    public static class: Class<AccessibilityNodeProvider>;
    public static HOST_VIEW_ID: number;
    public constructor();
    public findAccessibilityNodeInfosByText(param0: string, param1: number): List<any>;
    public performAction(param0: number, param1: number, param2: Bundle): boolean;
    public findFocus(param0: number): AccessibilityNodeInfo;
    public createAccessibilityNodeInfo(param0: number): AccessibilityNodeInfo;
    public addExtraDataToAccessibilityNodeInfo(param0: number, param1: AccessibilityNodeInfo, param2: string, param3: Bundle): void;
}

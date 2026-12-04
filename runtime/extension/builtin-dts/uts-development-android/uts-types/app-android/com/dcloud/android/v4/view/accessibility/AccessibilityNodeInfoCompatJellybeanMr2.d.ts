import List from '../../../../../../java/util/List';
import Object from '../../../../../../java/lang/Object';
import Class from '../../../../../../java/lang/Class';
export default class AccessibilityNodeInfoCompatJellybeanMr2 {
    public static class: Class<AccessibilityNodeInfoCompatJellybeanMr2>;
    public constructor();
    public static isEditable(param0: Object): boolean;
    public static findAccessibilityNodeInfosByViewId(param0: Object, param1: string): List<any>;
    public static setEditable(param0: Object, param1: boolean): void;
    public static getTextSelectionEnd(param0: Object): number;
    public static setTextSelection(param0: Object, param1: number, param2: number): void;
    public static setViewIdResourceName(param0: Object, param1: string): void;
    public static refresh(param0: Object): boolean;
    public static getViewIdResourceName(param0: Object): string;
    public static getTextSelectionStart(param0: Object): number;
}

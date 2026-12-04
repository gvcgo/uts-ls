import List from '../../../../../../java/util/List';
import CharSequence from '../../../../../../java/lang/CharSequence';
import View from '../../../../../../android/view/View';
import Object from '../../../../../../java/lang/Object';
import Class from '../../../../../../java/lang/Class';
export default class AccessibilityNodeInfoCompatApi21 {
    public static class: Class<AccessibilityNodeInfoCompatApi21>;
    public constructor();
    public static removeChild(param0: Object, param1: View): boolean;
    public static getActionList(param0: Object): List<any>;
    public static setError(param0: Object, param1: CharSequence): void;
    public static getWindow(param0: Object): Object;
    public static removeChild(param0: Object, param1: View, param2: number): boolean;
    public static obtainCollectionItemInfo(param0: number, param1: number, param2: number, param3: number, param4: boolean, param5: boolean): Object;
    public static getError(param0: Object): CharSequence;
    public static obtainCollectionInfo(param0: number, param1: number, param2: boolean, param3: number): Object;
    public static setMaxTextLength(param0: Object, param1: number): void;
    public static newAccessibilityAction(param0: number, param1: CharSequence): Object;
    public static getMaxTextLength(param0: Object): number;
    public static getAccessibilityActionLabel(param0: Object): CharSequence;
    public static addAction(param0: Object, param1: Object): void;
    public static removeAction(param0: Object, param1: Object): boolean;
    public static getAccessibilityActionId(param0: Object): number;
}

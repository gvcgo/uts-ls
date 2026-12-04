import Bundle from '../../../../../../android/os/Bundle';
import View from '../../../../../../android/view/View';
import Object from '../../../../../../java/lang/Object';
import Class from '../../../../../../java/lang/Class';
export default class AccessibilityNodeInfoCompatJellyBean {
    public static class: Class<AccessibilityNodeInfoCompatJellyBean>;
    public constructor();
    public static findFocus(param0: Object, param1: number): Object;
    public static setVisibleToUser(param0: Object, param1: boolean): void;
    public static obtain(param0: View, param1: number): Object;
    public static setSource(param0: Object, param1: View, param2: number): void;
    public static performAction(param0: Object, param1: number, param2: Bundle): boolean;
    public static getMovementGranularities(param0: Object): number;
    public static isAccessibilityFocused(param0: Object): boolean;
    public static focusSearch(param0: Object, param1: number): Object;
    public static setAccesibilityFocused(param0: Object, param1: boolean): void;
    public static addChild(param0: Object, param1: View, param2: number): void;
    public static isVisibleToUser(param0: Object): boolean;
    public static setParent(param0: Object, param1: View, param2: number): void;
    public static setMovementGranularities(param0: Object, param1: number): void;
}

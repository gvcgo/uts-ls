import Rect from '../../../../../../android/graphics/Rect';
import Object from '../../../../../../java/lang/Object';
import Class from '../../../../../../java/lang/Class';
export default class AccessibilityWindowInfoCompatApi21 {
    public static class: Class<AccessibilityWindowInfoCompatApi21>;
    public constructor();
    public static isFocused(param0: Object): boolean;
    public static getParent(param0: Object): Object;
    public static getLayer(param0: Object): number;
    public static obtain(): Object;
    public static obtain(param0: Object): Object;
    public static getId(param0: Object): number;
    public static getChild(param0: Object, param1: number): Object;
    public static recycle(param0: Object): void;
    public static isAccessibilityFocused(param0: Object): boolean;
    public static isActive(param0: Object): boolean;
    public static getBoundsInScreen(param0: Object, param1: Rect): void;
    public static getRoot(param0: Object): Object;
    public static getType(param0: Object): number;
    public static getChildCount(param0: Object): number;
}

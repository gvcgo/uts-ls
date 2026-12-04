import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
import AccessibilityEvent from '../../../android/view/accessibility/AccessibilityEvent';
import ViewGroup from '../../../android/view/ViewGroup';
export default class ViewGroupCompat {
    public static class: Class<ViewGroupCompat>;
    public static LAYOUT_MODE_OPTICAL_BOUNDS: number;
    public static LAYOUT_MODE_CLIP_BOUNDS: number;
    public static getLayoutMode(param0: ViewGroup): number;
    public static getNestedScrollAxes(param0: ViewGroup): number;
    public static isTransitionGroup(param0: ViewGroup): boolean;
    public static setLayoutMode(param0: ViewGroup, param1: number): void;
    public static setTransitionGroup(param0: ViewGroup, param1: boolean): void;
    public static onRequestSendAccessibilityEvent(param0: ViewGroup, param1: View, param2: AccessibilityEvent): boolean;
    public static setMotionEventSplittingEnabled(param0: ViewGroup, param1: boolean): void;
}

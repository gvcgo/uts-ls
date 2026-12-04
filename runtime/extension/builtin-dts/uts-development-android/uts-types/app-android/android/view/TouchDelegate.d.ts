import Rect from '../../android/graphics/Rect';
import TouchDelegateInfo from '../../android/view/accessibility/AccessibilityNodeInfo/TouchDelegateInfo';
import MotionEvent from '../../android/view/MotionEvent';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
export default class TouchDelegate {
    public static class: Class<TouchDelegate>;
    public static BELOW: number;
    public static TO_RIGHT: number;
    public static TO_LEFT: number;
    public static ABOVE: number;
    public constructor(param0: Rect, param1: View);
    public getTouchDelegateInfo(): TouchDelegateInfo;
    public onTouchExplorationHoverEvent(param0: MotionEvent): boolean;
    public onTouchEvent(param0: MotionEvent): boolean;
}

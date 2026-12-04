import ViewParent from '../../../../../android/view/ViewParent';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
import AccessibilityEvent from '../../../../../android/view/accessibility/AccessibilityEvent';
export default class ViewParentCompatICS {
    public static class: Class<ViewParentCompatICS>;
    public constructor();
    public static requestSendAccessibilityEvent(param0: ViewParent, param1: View, param2: AccessibilityEvent): boolean;
}

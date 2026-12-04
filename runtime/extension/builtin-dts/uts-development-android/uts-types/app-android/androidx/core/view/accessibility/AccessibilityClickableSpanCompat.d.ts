import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
import ClickableSpan from '../../../../android/text/style/ClickableSpan';
import AccessibilityNodeInfoCompat from '../../../../androidx/core/view/accessibility/AccessibilityNodeInfoCompat';
export default class AccessibilityClickableSpanCompat extends ClickableSpan {
    public static class: Class<AccessibilityClickableSpanCompat>;
    public static SPAN_ID: string;
    public constructor(param0: number, param1: AccessibilityNodeInfoCompat, param2: number);
    public onClick(param0: View): void;
}

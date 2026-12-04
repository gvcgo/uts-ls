import Class from '../../../java/lang/Class';
import AccessibilityEvent from '../../../android/view/accessibility/AccessibilityEvent';
export default interface AccessibilityEventFilter {
    accept(param0: AccessibilityEvent): boolean;
}

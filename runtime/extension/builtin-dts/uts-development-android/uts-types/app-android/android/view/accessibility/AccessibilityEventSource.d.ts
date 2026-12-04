import Class from '../../../java/lang/Class';
import AccessibilityEvent from '../../../android/view/accessibility/AccessibilityEvent';
export default interface AccessibilityEventSource {
    sendAccessibilityEventUnchecked(param0: AccessibilityEvent): void;
    sendAccessibilityEvent(param0: number): void;
}

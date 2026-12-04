import AccessibilityButtonController from '../../../android/accessibilityservice/AccessibilityButtonController';
import Class from '../../../java/lang/Class';
export default class AccessibilityButtonCallback {
    public static class: Class<AccessibilityButtonCallback>;
    public constructor();
    public onAvailabilityChanged(param0: AccessibilityButtonController, param1: boolean): void;
    public onClicked(param0: AccessibilityButtonController): void;
}

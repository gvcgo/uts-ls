import AccessibilityButtonCallback from '../../android/accessibilityservice/AccessibilityButtonController/AccessibilityButtonCallback';
import Handler from '../../android/os/Handler';
import Class from '../../java/lang/Class';
export default class AccessibilityButtonController {
    public static class: Class<AccessibilityButtonController>;
    static AccessibilityButtonCallback: typeof AccessibilityButtonCallback;
    public constructor();
    public unregisterAccessibilityButtonCallback(param0: AccessibilityButtonCallback): void;
    public registerAccessibilityButtonCallback(param0: AccessibilityButtonCallback): void;
    public isAccessibilityButtonAvailable(): boolean;
    public registerAccessibilityButtonCallback(param0: AccessibilityButtonCallback, param1: Handler): void;
}

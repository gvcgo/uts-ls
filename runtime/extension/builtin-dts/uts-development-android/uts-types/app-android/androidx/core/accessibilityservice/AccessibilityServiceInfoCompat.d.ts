import AccessibilityServiceInfo from '../../../android/accessibilityservice/AccessibilityServiceInfo';
import PackageManager from '../../../android/content/pm/PackageManager';
import Class from '../../../java/lang/Class';
export default class AccessibilityServiceInfoCompat {
    public static class: Class<AccessibilityServiceInfoCompat>;
    public static FLAG_REPORT_VIEW_IDS: number;
    public static CAPABILITY_CAN_FILTER_KEY_EVENTS: number;
    public static FLAG_REQUEST_TOUCH_EXPLORATION_MODE: number;
    public static FLAG_REQUEST_ENHANCED_WEB_ACCESSIBILITY: number;
    public static CAPABILITY_CAN_RETRIEVE_WINDOW_CONTENT: number;
    public static FEEDBACK_ALL_MASK: number;
    public static FLAG_INCLUDE_NOT_IMPORTANT_VIEWS: number;
    public static CAPABILITY_CAN_REQUEST_TOUCH_EXPLORATION: number;
    public static FLAG_REQUEST_FILTER_KEY_EVENTS: number;
    public static CAPABILITY_CAN_REQUEST_ENHANCED_WEB_ACCESSIBILITY: number;
    public static FEEDBACK_BRAILLE: number;
    public static getCapabilities(param0: AccessibilityServiceInfo): number;
    public static flagToString(param0: number): string;
    public static capabilityToString(param0: number): string;
    public static feedbackTypeToString(param0: number): string;
    public static loadDescription(param0: AccessibilityServiceInfo, param1: PackageManager): string;
}

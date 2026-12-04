import AccessibilityServiceInfo from '../../../../../android/accessibilityservice/AccessibilityServiceInfo';
import Class from '../../../../../java/lang/Class';
import AccessibilityServiceInfoVersionImpl from '../../../../../com/dcloud/android/v4/accessibilityservice/AccessibilityServiceInfoCompat/AccessibilityServiceInfoVersionImpl';
import ResolveInfo from '../../../../../android/content/pm/ResolveInfo';
export default class AccessibilityServiceInfoCompat {
    public static class: Class<AccessibilityServiceInfoCompat>;
    public static FLAG_REQUEST_TOUCH_EXPLORATION_MODE: number;
    public static CAPABILITY_CAN_RETRIEVE_WINDOW_CONTENT: number;
    public static FEEDBACK_ALL_MASK: number;
    public static DEFAULT: number;
    public static FLAG_REQUEST_FILTER_KEY_EVENTS: number;
    public static FEEDBACK_BRAILLE: number;
    public static FLAG_REPORT_VIEW_IDS: number;
    public static CAPABILITY_CAN_FILTER_KEY_EVENTS: number;
    public static FLAG_REQUEST_ENHANCED_WEB_ACCESSIBILITY: number;
    public static FLAG_INCLUDE_NOT_IMPORTANT_VIEWS: number;
    public static CAPABILITY_CAN_REQUEST_TOUCH_EXPLORATION: number;
    public static CAPABILITY_CAN_REQUEST_ENHANCED_WEB_ACCESSIBILITY: number;
    public static getCanRetrieveWindowContent(param0: AccessibilityServiceInfo): boolean;
    public static getId(param0: AccessibilityServiceInfo): string;
    public static getResolveInfo(param0: AccessibilityServiceInfo): ResolveInfo;
    public static getDescription(param0: AccessibilityServiceInfo): string;
    public static getSettingsActivityName(param0: AccessibilityServiceInfo): string;
    public static getCapabilities(param0: AccessibilityServiceInfo): number;
    public static flagToString(param0: number): string;
    public static capabilityToString(param0: number): string;
    public static feedbackTypeToString(param0: number): string;
}

import AccessibilityServiceInfo from '../../../../../android/accessibilityservice/AccessibilityServiceInfo';
import Class from '../../../../../java/lang/Class';
import ResolveInfo from '../../../../../android/content/pm/ResolveInfo';
export default class AccessibilityServiceInfoCompatIcs {
    public static class: Class<AccessibilityServiceInfoCompatIcs>;
    public constructor();
    public static getCanRetrieveWindowContent(param0: AccessibilityServiceInfo): boolean;
    public static getId(param0: AccessibilityServiceInfo): string;
    public static getResolveInfo(param0: AccessibilityServiceInfo): ResolveInfo;
    public static getDescription(param0: AccessibilityServiceInfo): string;
    public static getSettingsActivityName(param0: AccessibilityServiceInfo): string;
}

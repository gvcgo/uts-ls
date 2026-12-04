import PermissionInfo from '../../../../android/content/pm/PermissionInfo';
import Protection from '../../../../androidx/core/content/pm/PermissionInfoCompat/Protection';
import Class from '../../../../java/lang/Class';
import ProtectionFlags from '../../../../androidx/core/content/pm/PermissionInfoCompat/ProtectionFlags';
export default class PermissionInfoCompat {
    public static class: Class<PermissionInfoCompat>;
    static ProtectionFlags: typeof ProtectionFlags;
    static Protection: typeof Protection;
    public static getProtectionFlags(param0: PermissionInfo): number;
    public static getProtection(param0: PermissionInfo): number;
}

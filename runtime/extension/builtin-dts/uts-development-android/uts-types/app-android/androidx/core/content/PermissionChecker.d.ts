import Context from '../../../android/content/Context';
import PermissionResult from '../../../androidx/core/content/PermissionChecker/PermissionResult';
import Class from '../../../java/lang/Class';
export default class PermissionChecker {
    public static class: Class<PermissionChecker>;
    public static PERMISSION_DENIED_APP_OP: number;
    public static PERMISSION_GRANTED: number;
    public static PERMISSION_DENIED: number;
    static PermissionResult: typeof PermissionResult;
    public static checkPermission(param0: Context, param1: string, param2: number, param3: number, param4: string): number;
    public static checkCallingPermission(param0: Context, param1: string, param2: string): number;
    public static checkSelfPermission(param0: Context, param1: string): number;
    public static checkCallingOrSelfPermission(param0: Context, param1: string): number;
}

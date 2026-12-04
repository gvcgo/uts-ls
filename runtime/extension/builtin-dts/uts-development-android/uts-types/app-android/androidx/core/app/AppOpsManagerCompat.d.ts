import Context from '../../../android/content/Context';
import Class from '../../../java/lang/Class';
export default class AppOpsManagerCompat {
    public static class: Class<AppOpsManagerCompat>;
    public static MODE_DEFAULT: number;
    public static MODE_ERRORED: number;
    public static MODE_IGNORED: number;
    public static MODE_ALLOWED: number;
    public static noteOpNoThrow(param0: Context, param1: string, param2: number, param3: string): number;
    public static noteOp(param0: Context, param1: string, param2: number, param3: string): number;
    public static noteProxyOp(param0: Context, param1: string, param2: string): number;
    public static permissionToOp(param0: string): string;
    public static noteProxyOpNoThrow(param0: Context, param1: string, param2: string): number;
}

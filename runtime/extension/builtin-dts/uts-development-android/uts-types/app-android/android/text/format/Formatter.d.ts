import Context from '../../../android/content/Context';
import Class from '../../../java/lang/Class';
export default class Formatter {
    public static class: Class<Formatter>;
    public constructor();
    public static formatFileSize(param0: Context, param1: number): string;
    public static formatIpAddress(param0: number): string;
    public static formatShortFileSize(param0: Context, param1: number): string;
}

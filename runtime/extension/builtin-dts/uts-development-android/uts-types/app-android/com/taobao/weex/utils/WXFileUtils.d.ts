import Context from '../../../../android/content/Context';
import Closeable from '../../../../java/io/Closeable';
import Class from '../../../../java/lang/Class';
import File from '../../../../java/io/File';
import InputStream from '../../../../java/io/InputStream';
export default class WXFileUtils {
    public static class: Class<WXFileUtils>;
    public constructor();
    public static loadAsset(param0: string, param1: Context): string;
    public static loadFileOrAsset(param0: string, param1: Context): string;
    public static md5(param0: string): string;
    public static readBytesFromAssets(param0: string, param1: Context): number[];
    public static md5(param0: number[]): string;
    public static base64Md5(param0: string): string;
    public static closeIo(param0: Closeable): void;
    public static copyFile(param0: File, param1: File): void;
    public static saveFile(param0: string, param1: number[], param2: Context): boolean;
    public static base64Md5(param0: number[]): string;
    public static extractSo(param0: string, param1: string): boolean;
    public static copyFileWithException(param0: File, param1: File): void;
}

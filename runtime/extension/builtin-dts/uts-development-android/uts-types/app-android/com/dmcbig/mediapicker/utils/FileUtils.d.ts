import Context from '../../../../android/content/Context';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
import File from '../../../../java/io/File';
export default class FileUtils {
    public static class: Class<FileUtils>;
    public constructor();
    public getSizeByUnit(param0: number): string;
    public static getRealPathFromURI(param0: Context, param1: Uri): string;
    public static fileSize(param0: number): string;
    public static getCacheDirectory(param0: Context, param1: boolean): File;
    public static getMimeTypeByFileName(param0: string): string;
    public static createTmpFile(param0: Context): File;
    public static getCacheDirectory(param0: Context): File;
    public static getIndividualCacheDirectory(param0: Context, param1: string): File;
    public static getMimeType(param0: Context, param1: Uri): string;
}

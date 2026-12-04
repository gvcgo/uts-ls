import Context from '../../../../android/content/Context';
import Class from '../../../../java/lang/Class';
import File from '../../../../java/io/File';
export default class StorageUtils {
    public static class: Class<StorageUtils>;
    public static getCacheDirectory(param0: Context, param1: boolean): File;
    public static getCacheDirectory(param0: Context): File;
    public static getIndividualCacheDirectory(param0: Context): File;
    public static getOwnCacheDirectory(param0: Context, param1: string): File;
}

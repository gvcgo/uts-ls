import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import FileColumns from '../../../android/provider/MediaStore/Files/FileColumns';
export default class Files {
    public static class: Class<Files>;
    static FileColumns: typeof FileColumns;
    public constructor();
    public static getContentUri(param0: string, param1: number): Uri;
    public static getContentUri(param0: string): Uri;
}

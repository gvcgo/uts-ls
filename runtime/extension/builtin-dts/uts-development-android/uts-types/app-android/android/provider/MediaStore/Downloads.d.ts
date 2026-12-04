import DownloadColumns from '../../../android/provider/MediaStore/DownloadColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class Downloads implements DownloadColumns {
    public static class: Class<Downloads>;
    public static INTERNAL_CONTENT_URI: Uri;
    public static CONTENT_TYPE: string;
    public static EXTERNAL_CONTENT_URI: Uri;
    public static getContentUri(param0: string, param1: number): Uri;
    public static getContentUri(param0: string): Uri;
}

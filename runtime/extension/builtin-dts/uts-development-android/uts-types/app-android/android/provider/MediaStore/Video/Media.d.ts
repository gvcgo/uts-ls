import VideoColumns from '../../../../android/provider/MediaStore/Video/VideoColumns';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class Media implements VideoColumns {
    public static class: Class<Media>;
    public static DEFAULT_SORT_ORDER: string;
    public static INTERNAL_CONTENT_URI: Uri;
    public static CONTENT_TYPE: string;
    public static EXTERNAL_CONTENT_URI: Uri;
    public constructor();
    public static getContentUri(param0: string, param1: number): Uri;
    public static getContentUri(param0: string): Uri;
}

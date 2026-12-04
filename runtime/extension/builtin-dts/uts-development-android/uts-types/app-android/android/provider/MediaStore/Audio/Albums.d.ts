import BaseColumns from '../../../../android/provider/BaseColumns';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
import AlbumColumns from '../../../../android/provider/MediaStore/Audio/AlbumColumns';
export default class Albums implements BaseColumns, AlbumColumns {
    public static class: Class<Albums>;
    public static DEFAULT_SORT_ORDER: string;
    public static INTERNAL_CONTENT_URI: Uri;
    public static CONTENT_TYPE: string;
    public static EXTERNAL_CONTENT_URI: Uri;
    public static ENTRY_CONTENT_TYPE: string;
    public constructor();
    public static getContentUri(param0: string): Uri;
}

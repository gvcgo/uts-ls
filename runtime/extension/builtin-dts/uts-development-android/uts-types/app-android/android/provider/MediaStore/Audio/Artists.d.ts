import Albums from '../../../../android/provider/MediaStore/Audio/Artists/Albums';
import ArtistColumns from '../../../../android/provider/MediaStore/Audio/ArtistColumns';
import BaseColumns from '../../../../android/provider/BaseColumns';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class Artists implements BaseColumns, ArtistColumns {
    public static class: Class<Artists>;
    public static DEFAULT_SORT_ORDER: string;
    public static INTERNAL_CONTENT_URI: Uri;
    public static CONTENT_TYPE: string;
    public static EXTERNAL_CONTENT_URI: Uri;
    public static ENTRY_CONTENT_TYPE: string;
    static Albums: typeof Albums;
    public constructor();
    public static getContentUri(param0: string): Uri;
}

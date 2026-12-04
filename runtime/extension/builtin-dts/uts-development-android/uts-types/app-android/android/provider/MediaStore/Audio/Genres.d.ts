import GenresColumns from '../../../../android/provider/MediaStore/Audio/GenresColumns';
import Members from '../../../../android/provider/MediaStore/Audio/Genres/Members';
import BaseColumns from '../../../../android/provider/BaseColumns';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class Genres implements BaseColumns, GenresColumns {
    public static class: Class<Genres>;
    public static DEFAULT_SORT_ORDER: string;
    public static INTERNAL_CONTENT_URI: Uri;
    public static CONTENT_TYPE: string;
    public static EXTERNAL_CONTENT_URI: Uri;
    public static ENTRY_CONTENT_TYPE: string;
    static Members: typeof Members;
    public constructor();
    public static getContentUriForAudioId(param0: string, param1: number): Uri;
    public static getContentUri(param0: string): Uri;
}

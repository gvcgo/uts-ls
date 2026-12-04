import AudioColumns from '../../../../android/provider/MediaStore/Audio/AudioColumns';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class Media implements AudioColumns {
    public static class: Class<Media>;
    public static DEFAULT_SORT_ORDER: string;
    public static RECORD_SOUND_ACTION: string;
    public static INTERNAL_CONTENT_URI: Uri;
    public static CONTENT_TYPE: string;
    public static EXTERNAL_CONTENT_URI: Uri;
    public static ENTRY_CONTENT_TYPE: string;
    public static EXTRA_MAX_BYTES: string;
    public constructor();
    public static getContentUri(param0: string, param1: number): Uri;
    public static getContentUriForPath(param0: string): Uri;
    public static getContentUri(param0: string): Uri;
}

import PlaylistsColumns from '../../../../android/provider/MediaStore/Audio/PlaylistsColumns';
import BaseColumns from '../../../../android/provider/BaseColumns';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
import Members from '../../../../android/provider/MediaStore/Audio/Playlists/Members';
export default class Playlists implements BaseColumns, PlaylistsColumns {
    public static class: Class<Playlists>;
    public static DEFAULT_SORT_ORDER: string;
    public static INTERNAL_CONTENT_URI: Uri;
    public static CONTENT_TYPE: string;
    public static EXTERNAL_CONTENT_URI: Uri;
    public static ENTRY_CONTENT_TYPE: string;
    static Members: typeof Members;
    public constructor();
    public static getContentUri(param0: string): Uri;
}

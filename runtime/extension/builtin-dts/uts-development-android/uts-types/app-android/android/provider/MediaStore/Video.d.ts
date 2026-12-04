import ContentResolver from '../../../android/content/ContentResolver';
import VideoColumns from '../../../android/provider/MediaStore/Video/VideoColumns';
import Uri from '../../../android/net/Uri';
import Media from '../../../android/provider/MediaStore/Video/Media';
import Class from '../../../java/lang/Class';
import Cursor from '../../../android/database/Cursor';
import Thumbnails from '../../../android/provider/MediaStore/Video/Thumbnails';
export default class Video {
    public static class: Class<Video>;
    public static DEFAULT_SORT_ORDER: string;
    static VideoColumns: typeof VideoColumns;
    static Media: typeof Media;
    static Thumbnails: typeof Thumbnails;
    public constructor();
    public static query(param0: ContentResolver, param1: Uri, param2: string[]): Cursor;
}

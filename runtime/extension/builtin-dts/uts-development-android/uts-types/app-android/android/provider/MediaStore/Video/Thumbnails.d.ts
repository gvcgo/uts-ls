import ContentResolver from '../../../../android/content/ContentResolver';
import Bitmap from '../../../../android/graphics/Bitmap';
import BaseColumns from '../../../../android/provider/BaseColumns';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
import Options from '../../../../android/graphics/BitmapFactory/Options';
import Size from '../../../../android/util/Size';
export default class Thumbnails implements BaseColumns {
    public static class: Class<Thumbnails>;
    public static FULL_SCREEN_KIND: number;
    public static WIDTH: string;
    public static EXTERNAL_CONTENT_URI: Uri;
    public static MINI_KIND: number;
    public static DEFAULT_SORT_ORDER: string;
    public static MICRO_KIND: number;
    public static KIND: string;
    public static VIDEO_ID: string;
    public static DATA: string;
    public static INTERNAL_CONTENT_URI: Uri;
    public static HEIGHT: string;
    public constructor();
    public static cancelThumbnailRequest(param0: ContentResolver, param1: number): void;
    public static getThumbnail(param0: ContentResolver, param1: number, param2: number, param3: number, param4: Options): Bitmap;
    public static cancelThumbnailRequest(param0: ContentResolver, param1: number, param2: number): void;
    public static getThumbnail(param0: ContentResolver, param1: number, param2: number, param3: Options): Bitmap;
    public static getKindSize(param0: number): Size;
    public static getContentUri(param0: string): Uri;
}

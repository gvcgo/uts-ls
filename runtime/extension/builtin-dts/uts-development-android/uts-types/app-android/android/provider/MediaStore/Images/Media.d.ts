import ImageColumns from '../../../../android/provider/MediaStore/Images/ImageColumns';
import ContentResolver from '../../../../android/content/ContentResolver';
import Bitmap from '../../../../android/graphics/Bitmap';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
import Cursor from '../../../../android/database/Cursor';
export default class Media implements ImageColumns {
    public static class: Class<Media>;
    public static EXTERNAL_CONTENT_URI: Uri;
    public static DEFAULT_SORT_ORDER: string;
    public static INTERNAL_CONTENT_URI: Uri;
    public static CONTENT_TYPE: string;
    public constructor();
    public static query(param0: ContentResolver, param1: Uri, param2: string[]): Cursor;
    public static query(param0: ContentResolver, param1: Uri, param2: string[], param3: string, param4: string[], param5: string): Cursor;
    public static getBitmap(param0: ContentResolver, param1: Uri): Bitmap;
    public static insertImage(param0: ContentResolver, param1: Bitmap, param2: string, param3: string): string;
    public static query(param0: ContentResolver, param1: Uri, param2: string[], param3: string, param4: string): Cursor;
    public static insertImage(param0: ContentResolver, param1: string, param2: string, param3: string): string;
    public static getContentUri(param0: string, param1: number): Uri;
    public static getContentUri(param0: string): Uri;
}

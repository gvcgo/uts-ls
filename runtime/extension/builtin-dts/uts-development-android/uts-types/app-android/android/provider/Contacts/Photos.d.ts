import PhotosColumns from '../../../android/provider/Contacts/PhotosColumns';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class Photos implements BaseColumns, PhotosColumns {
    public static class: Class<Photos>;
    public static DEFAULT_SORT_ORDER: string;
    public static CONTENT_URI: Uri;
    public static CONTENT_DIRECTORY: string;
}

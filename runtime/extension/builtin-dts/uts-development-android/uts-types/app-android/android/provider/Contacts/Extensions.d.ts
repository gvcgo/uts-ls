import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import ExtensionsColumns from '../../../android/provider/Contacts/ExtensionsColumns';
export default class Extensions implements BaseColumns, ExtensionsColumns {
    public static class: Class<Extensions>;
    public static DEFAULT_SORT_ORDER: string;
    public static PERSON_ID: string;
    public static CONTENT_ITEM_TYPE: string;
    public static CONTENT_TYPE: string;
    public static CONTENT_URI: Uri;
}

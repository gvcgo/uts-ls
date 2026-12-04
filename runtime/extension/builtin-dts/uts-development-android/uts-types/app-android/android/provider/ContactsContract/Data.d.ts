import ContentResolver from '../../../android/content/ContentResolver';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import DataColumnsWithJoins from '../../../android/provider/ContactsContract/DataColumnsWithJoins';
export default class Data implements DataColumnsWithJoins {
    public static class: Class<Data>;
    public static EXTRA_ADDRESS_BOOK_INDEX_TITLES: string;
    public static EXTRA_ADDRESS_BOOK_INDEX_COUNTS: string;
    public static CONTENT_TYPE: string;
    public static CONTENT_URI: Uri;
    public static VISIBLE_CONTACTS_ONLY: string;
    public static EXTRA_ADDRESS_BOOK_INDEX: string;
    public static getContactLookupUri(param0: ContentResolver, param1: Uri): Uri;
}

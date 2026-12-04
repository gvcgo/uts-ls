import Uri from '../../../../android/net/Uri';
import CommonColumns from '../../../../android/provider/ContactsContract/CommonDataKinds/CommonColumns';
import Class from '../../../../java/lang/Class';
import DataColumnsWithJoins from '../../../../android/provider/ContactsContract/DataColumnsWithJoins';
export default class Contactables implements DataColumnsWithJoins, CommonColumns {
    public static class: Class<Contactables>;
    public static EXTRA_ADDRESS_BOOK_INDEX_TITLES: string;
    public static EXTRA_ADDRESS_BOOK_INDEX_COUNTS: string;
    public static CONTENT_URI: Uri;
    public static CONTENT_FILTER_URI: Uri;
    public static VISIBLE_CONTACTS_ONLY: string;
    public static EXTRA_ADDRESS_BOOK_INDEX: string;
    public constructor();
}

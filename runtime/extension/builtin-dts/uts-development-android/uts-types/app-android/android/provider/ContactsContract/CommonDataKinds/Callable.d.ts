import Uri from '../../../../android/net/Uri';
import CommonColumns from '../../../../android/provider/ContactsContract/CommonDataKinds/CommonColumns';
import Class from '../../../../java/lang/Class';
import DataColumnsWithJoins from '../../../../android/provider/ContactsContract/DataColumnsWithJoins';
export default class Callable implements DataColumnsWithJoins, CommonColumns {
    public static class: Class<Callable>;
    public static EXTRA_ADDRESS_BOOK_INDEX_TITLES: string;
    public static EXTRA_ADDRESS_BOOK_INDEX_COUNTS: string;
    public static ENTERPRISE_CONTENT_FILTER_URI: Uri;
    public static CONTENT_URI: Uri;
    public static CONTENT_FILTER_URI: Uri;
    public static EXTRA_ADDRESS_BOOK_INDEX: string;
    public constructor();
}

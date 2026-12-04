import CharSequence from '../../../../java/lang/CharSequence';
import Uri from '../../../../android/net/Uri';
import CommonColumns from '../../../../android/provider/ContactsContract/CommonDataKinds/CommonColumns';
import Class from '../../../../java/lang/Class';
import DataColumnsWithJoins from '../../../../android/provider/ContactsContract/DataColumnsWithJoins';
import Resources from '../../../../android/content/res/Resources';
export default class Email implements DataColumnsWithJoins, CommonColumns {
    public static class: Class<Email>;
    public static EXTRA_ADDRESS_BOOK_INDEX_COUNTS: string;
    public static DISPLAY_NAME: string;
    public static CONTENT_FILTER_URI: Uri;
    public static EXTRA_ADDRESS_BOOK_INDEX: string;
    public static TYPE_HOME: number;
    public static ENTERPRISE_CONTENT_LOOKUP_URI: Uri;
    public static EXTRA_ADDRESS_BOOK_INDEX_TITLES: string;
    public static CONTENT_ITEM_TYPE: string;
    public static CONTENT_LOOKUP_URI: Uri;
    public static ENTERPRISE_CONTENT_FILTER_URI: Uri;
    public static CONTENT_TYPE: string;
    public static CONTENT_URI: Uri;
    public static ADDRESS: string;
    public static TYPE_MOBILE: number;
    public static TYPE_OTHER: number;
    public static TYPE_WORK: number;
    public static getTypeLabelResource(param0: number): number;
    public static getTypeLabel(param0: Resources, param1: number, param2: CharSequence): CharSequence;
}

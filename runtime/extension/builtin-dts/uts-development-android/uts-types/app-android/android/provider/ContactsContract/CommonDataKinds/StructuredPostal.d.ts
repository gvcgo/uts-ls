import CharSequence from '../../../../java/lang/CharSequence';
import Uri from '../../../../android/net/Uri';
import CommonColumns from '../../../../android/provider/ContactsContract/CommonDataKinds/CommonColumns';
import Class from '../../../../java/lang/Class';
import DataColumnsWithJoins from '../../../../android/provider/ContactsContract/DataColumnsWithJoins';
import Resources from '../../../../android/content/res/Resources';
export default class StructuredPostal implements DataColumnsWithJoins, CommonColumns {
    public static class: Class<StructuredPostal>;
    public static NEIGHBORHOOD: string;
    public static POBOX: string;
    public static EXTRA_ADDRESS_BOOK_INDEX_COUNTS: string;
    public static FORMATTED_ADDRESS: string;
    public static STREET: string;
    public static POSTCODE: string;
    public static CITY: string;
    public static EXTRA_ADDRESS_BOOK_INDEX: string;
    public static TYPE_HOME: number;
    public static EXTRA_ADDRESS_BOOK_INDEX_TITLES: string;
    public static CONTENT_ITEM_TYPE: string;
    public static CONTENT_TYPE: string;
    public static CONTENT_URI: Uri;
    public static REGION: string;
    public static TYPE_OTHER: number;
    public static COUNTRY: string;
    public static TYPE_WORK: number;
    public static getTypeLabelResource(param0: number): number;
    public static getTypeLabel(param0: Resources, param1: number, param2: CharSequence): CharSequence;
}

import CharSequence from '../../../../java/lang/CharSequence';
import CommonColumns from '../../../../android/provider/ContactsContract/CommonDataKinds/CommonColumns';
import Class from '../../../../java/lang/Class';
import Integer from '../../../../java/lang/Integer';
import DataColumnsWithJoins from '../../../../android/provider/ContactsContract/DataColumnsWithJoins';
import Resources from '../../../../android/content/res/Resources';
export default class Event implements DataColumnsWithJoins, CommonColumns {
    public static class: Class<Event>;
    public static START_DATE: string;
    public static EXTRA_ADDRESS_BOOK_INDEX_TITLES: string;
    public static CONTENT_ITEM_TYPE: string;
    public static EXTRA_ADDRESS_BOOK_INDEX_COUNTS: string;
    public static TYPE_ANNIVERSARY: number;
    public static TYPE_BIRTHDAY: number;
    public static TYPE_OTHER: number;
    public static EXTRA_ADDRESS_BOOK_INDEX: string;
    public static getTypeResource(param0: Integer): number;
    public static getTypeLabel(param0: Resources, param1: number, param2: CharSequence): CharSequence;
}

import CharSequence from '../../../../java/lang/CharSequence';
import CommonColumns from '../../../../android/provider/ContactsContract/CommonDataKinds/CommonColumns';
import Class from '../../../../java/lang/Class';
import DataColumnsWithJoins from '../../../../android/provider/ContactsContract/DataColumnsWithJoins';
import Resources from '../../../../android/content/res/Resources';
export default class Organization implements DataColumnsWithJoins, CommonColumns {
    public static class: Class<Organization>;
    public static TITLE: string;
    public static PHONETIC_NAME: string;
    public static EXTRA_ADDRESS_BOOK_INDEX_COUNTS: string;
    public static DEPARTMENT: string;
    public static JOB_DESCRIPTION: string;
    public static EXTRA_ADDRESS_BOOK_INDEX: string;
    public static PHONETIC_NAME_STYLE: string;
    public static OFFICE_LOCATION: string;
    public static EXTRA_ADDRESS_BOOK_INDEX_TITLES: string;
    public static CONTENT_ITEM_TYPE: string;
    public static COMPANY: string;
    public static SYMBOL: string;
    public static TYPE_OTHER: number;
    public static TYPE_WORK: number;
    public static getTypeLabelResource(param0: number): number;
    public static getTypeLabel(param0: Resources, param1: number, param2: CharSequence): CharSequence;
}

import CharSequence from '../../../../java/lang/CharSequence';
import CommonColumns from '../../../../android/provider/ContactsContract/CommonDataKinds/CommonColumns';
import Class from '../../../../java/lang/Class';
import DataColumnsWithJoins from '../../../../android/provider/ContactsContract/DataColumnsWithJoins';
import Resources from '../../../../android/content/res/Resources';
export default class SipAddress implements DataColumnsWithJoins, CommonColumns {
    public static class: Class<SipAddress>;
    public static TYPE_HOME: number;
    public static EXTRA_ADDRESS_BOOK_INDEX_TITLES: string;
    public static CONTENT_ITEM_TYPE: string;
    public static EXTRA_ADDRESS_BOOK_INDEX_COUNTS: string;
    public static TYPE_OTHER: number;
    public static EXTRA_ADDRESS_BOOK_INDEX: string;
    public static SIP_ADDRESS: string;
    public static TYPE_WORK: number;
    public static getTypeLabelResource(param0: number): number;
    public static getTypeLabel(param0: Resources, param1: number, param2: CharSequence): CharSequence;
}

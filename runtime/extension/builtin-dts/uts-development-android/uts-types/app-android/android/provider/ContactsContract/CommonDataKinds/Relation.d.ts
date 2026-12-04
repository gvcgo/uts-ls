import CharSequence from '../../../../java/lang/CharSequence';
import CommonColumns from '../../../../android/provider/ContactsContract/CommonDataKinds/CommonColumns';
import Class from '../../../../java/lang/Class';
import DataColumnsWithJoins from '../../../../android/provider/ContactsContract/DataColumnsWithJoins';
import Resources from '../../../../android/content/res/Resources';
export default class Relation implements DataColumnsWithJoins, CommonColumns {
    public static class: Class<Relation>;
    public static TYPE_FRIEND: number;
    public static TYPE_REFERRED_BY: number;
    public static EXTRA_ADDRESS_BOOK_INDEX_COUNTS: string;
    public static TYPE_FATHER: number;
    public static NAME: string;
    public static TYPE_BROTHER: number;
    public static EXTRA_ADDRESS_BOOK_INDEX: string;
    public static TYPE_PARENT: number;
    public static TYPE_SISTER: number;
    public static EXTRA_ADDRESS_BOOK_INDEX_TITLES: string;
    public static TYPE_PARTNER: number;
    public static CONTENT_ITEM_TYPE: string;
    public static TYPE_SPOUSE: number;
    public static TYPE_ASSISTANT: number;
    public static TYPE_MOTHER: number;
    public static TYPE_CHILD: number;
    public static TYPE_RELATIVE: number;
    public static TYPE_DOMESTIC_PARTNER: number;
    public static TYPE_MANAGER: number;
    public static getTypeLabelResource(param0: number): number;
    public static getTypeLabel(param0: Resources, param1: number, param2: CharSequence): CharSequence;
}

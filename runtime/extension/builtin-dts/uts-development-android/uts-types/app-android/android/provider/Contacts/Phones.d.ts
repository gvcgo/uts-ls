import Context from '../../../android/content/Context';
import PhonesColumns from '../../../android/provider/Contacts/PhonesColumns';
import CharSequence from '../../../java/lang/CharSequence';
import BaseColumns from '../../../android/provider/BaseColumns';
import PeopleColumns from '../../../android/provider/Contacts/PeopleColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class Phones implements BaseColumns, PhonesColumns, PeopleColumns {
    public static class: Class<Phones>;
    public static DEFAULT_SORT_ORDER: string;
    public static PERSON_ID: string;
    public static CONTENT_ITEM_TYPE: string;
    public static CONTENT_TYPE: string;
    public static CONTENT_URI: Uri;
    public static CONTENT_FILTER_URL: Uri;
    public static getDisplayLabel(param0: Context, param1: number, param2: CharSequence): CharSequence;
    public static getDisplayLabel(param0: Context, param1: number, param2: CharSequence, param3: CharSequence[]): CharSequence;
}

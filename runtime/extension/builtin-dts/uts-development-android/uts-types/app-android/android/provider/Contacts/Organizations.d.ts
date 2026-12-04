import Context from '../../../android/content/Context';
import CharSequence from '../../../java/lang/CharSequence';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import OrganizationColumns from '../../../android/provider/Contacts/OrganizationColumns';
import Class from '../../../java/lang/Class';
export default class Organizations implements BaseColumns, OrganizationColumns {
    public static class: Class<Organizations>;
    public static DEFAULT_SORT_ORDER: string;
    public static CONTENT_URI: Uri;
    public static CONTENT_DIRECTORY: string;
    public static getDisplayLabel(param0: Context, param1: number, param2: CharSequence): CharSequence;
}

import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import GroupsColumns from '../../../android/provider/Contacts/GroupsColumns';
export default class Groups implements BaseColumns, GroupsColumns {
    public static class: Class<Groups>;
    public static DEFAULT_SORT_ORDER: string;
    public static CONTENT_ITEM_TYPE: string;
    public static GROUP_MY_CONTACTS: string;
    public static CONTENT_TYPE: string;
    public static CONTENT_URI: Uri;
    public static DELETED_CONTENT_URI: Uri;
    public static GROUP_ANDROID_STARRED: string;
}

import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import GroupsColumns from '../../../android/provider/Contacts/GroupsColumns';
export default class GroupMembership implements BaseColumns, GroupsColumns {
    public static class: Class<GroupMembership>;
    public static DEFAULT_SORT_ORDER: string;
    public static GROUP_SYNC_ID: string;
    public static PERSON_ID: string;
    public static GROUP_ID: string;
    public static CONTENT_ITEM_TYPE: string;
    public static CONTENT_TYPE: string;
    public static GROUP_SYNC_ACCOUNT_TYPE: string;
    public static RAW_CONTENT_URI: Uri;
    public static CONTENT_URI: Uri;
    public static CONTENT_DIRECTORY: string;
    public static GROUP_SYNC_ACCOUNT: string;
}

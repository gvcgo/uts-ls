import EntityIterator from '../../../android/content/EntityIterator';
import GroupsColumns from '../../../android/provider/ContactsContract/GroupsColumns';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import SyncColumns from '../../../android/provider/ContactsContract/SyncColumns';
import Cursor from '../../../android/database/Cursor';
export default class Groups implements BaseColumns, GroupsColumns, SyncColumns {
    public static class: Class<Groups>;
    public static CONTENT_ITEM_TYPE: string;
    public static CONTENT_TYPE: string;
    public static CONTENT_URI: Uri;
    public static CONTENT_SUMMARY_URI: Uri;
    public static newEntityIterator(param0: Cursor): EntityIterator;
}

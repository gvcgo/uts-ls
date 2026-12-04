import RawContactsColumns from '../../../../android/provider/ContactsContract/RawContactsColumns';
import DataUsageStatColumns from '../../../../android/provider/ContactsContract/DataUsageStatColumns';
import DataColumns from '../../../../android/provider/ContactsContract/DataColumns';
import BaseColumns from '../../../../android/provider/BaseColumns';
import ContactsColumns from '../../../../android/provider/ContactsContract/ContactsColumns';
import SyncColumns from '../../../../android/provider/ContactsContract/SyncColumns';
import StatusColumns from '../../../../android/provider/ContactsContract/StatusColumns';
import ContactStatusColumns from '../../../../android/provider/ContactsContract/ContactStatusColumns';
import ContactOptionsColumns from '../../../../android/provider/ContactsContract/ContactOptionsColumns';
import ContactNameColumns from '../../../../android/provider/ContactsContract/ContactNameColumns';
import BaseSyncColumns from '../../../../android/provider/ContactsContract/BaseSyncColumns';
import Class from '../../../../java/lang/Class';
export default class Entity implements BaseColumns, ContactsColumns, ContactNameColumns, RawContactsColumns, BaseSyncColumns, SyncColumns, DataColumns, StatusColumns, ContactOptionsColumns, ContactStatusColumns, DataUsageStatColumns {
    public static class: Class<Entity>;
    public static DATA_ID: string;
    public static RAW_CONTACT_ID: string;
    public static CONTENT_DIRECTORY: string;
}

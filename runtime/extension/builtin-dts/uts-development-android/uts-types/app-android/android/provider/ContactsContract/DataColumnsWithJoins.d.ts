import RawContactsColumns from '../../../android/provider/ContactsContract/RawContactsColumns';
import DataUsageStatColumns from '../../../android/provider/ContactsContract/DataUsageStatColumns';
import DataColumns from '../../../android/provider/ContactsContract/DataColumns';
import ContactOptionsColumns from '../../../android/provider/ContactsContract/ContactOptionsColumns';
import ContactNameColumns from '../../../android/provider/ContactsContract/ContactNameColumns';
import BaseColumns from '../../../android/provider/BaseColumns';
import Class from '../../../java/lang/Class';
import ContactsColumns from '../../../android/provider/ContactsContract/ContactsColumns';
import StatusColumns from '../../../android/provider/ContactsContract/StatusColumns';
import ContactStatusColumns from '../../../android/provider/ContactsContract/ContactStatusColumns';
export default interface DataColumnsWithJoins extends BaseColumns, DataColumns, StatusColumns, RawContactsColumns, ContactsColumns, ContactNameColumns, ContactOptionsColumns, ContactStatusColumns, DataUsageStatColumns {
}

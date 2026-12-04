import RawContactsColumns from '../../../android/provider/ContactsContract/RawContactsColumns';
import DataColumns from '../../../android/provider/ContactsContract/DataColumns';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class RawContactsEntity implements BaseColumns, DataColumns, RawContactsColumns {
    public static class: Class<RawContactsEntity>;
    public static DATA_ID: string;
    public static CONTENT_TYPE: string;
    public static CONTENT_URI: Uri;
    public static PROFILE_CONTENT_URI: Uri;
}

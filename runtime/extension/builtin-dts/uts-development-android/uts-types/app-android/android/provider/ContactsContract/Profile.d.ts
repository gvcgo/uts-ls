import ContactOptionsColumns from '../../../android/provider/ContactsContract/ContactOptionsColumns';
import ContactNameColumns from '../../../android/provider/ContactsContract/ContactNameColumns';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import ContactsColumns from '../../../android/provider/ContactsContract/ContactsColumns';
import ContactStatusColumns from '../../../android/provider/ContactsContract/ContactStatusColumns';
export default class Profile implements BaseColumns, ContactsColumns, ContactOptionsColumns, ContactNameColumns, ContactStatusColumns {
    public static class: Class<Profile>;
    public static CONTENT_URI: Uri;
    public static CONTENT_RAW_CONTACTS_URI: Uri;
    public static CONTENT_VCARD_URI: Uri;
    public static MIN_ID: number;
}

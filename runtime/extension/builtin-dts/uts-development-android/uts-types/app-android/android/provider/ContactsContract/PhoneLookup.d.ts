import ContactOptionsColumns from '../../../android/provider/ContactsContract/ContactOptionsColumns';
import ContactNameColumns from '../../../android/provider/ContactsContract/ContactNameColumns';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import ContactsColumns from '../../../android/provider/ContactsContract/ContactsColumns';
import PhoneLookupColumns from '../../../android/provider/ContactsContract/PhoneLookupColumns';
export default class PhoneLookup implements BaseColumns, PhoneLookupColumns, ContactsColumns, ContactOptionsColumns, ContactNameColumns {
    public static class: Class<PhoneLookup>;
    public static ENTERPRISE_CONTENT_FILTER_URI: Uri;
    public static CONTENT_FILTER_URI: Uri;
    public static QUERY_PARAMETER_SIP_ADDRESS: string;
}

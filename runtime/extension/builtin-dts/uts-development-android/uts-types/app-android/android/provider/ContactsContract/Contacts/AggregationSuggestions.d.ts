import Builder from '../../../../android/provider/ContactsContract/Contacts/AggregationSuggestions/Builder';
import ContactOptionsColumns from '../../../../android/provider/ContactsContract/ContactOptionsColumns';
import BaseColumns from '../../../../android/provider/BaseColumns';
import Class from '../../../../java/lang/Class';
import ContactsColumns from '../../../../android/provider/ContactsContract/ContactsColumns';
import ContactStatusColumns from '../../../../android/provider/ContactsContract/ContactStatusColumns';
export default class AggregationSuggestions implements BaseColumns, ContactsColumns, ContactOptionsColumns, ContactStatusColumns {
    public static class: Class<AggregationSuggestions>;
    public static CONTENT_DIRECTORY: string;
    static Builder: typeof Builder;
}

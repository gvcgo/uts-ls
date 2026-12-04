import EventsColumns from '../../../android/provider/CalendarContract/EventsColumns';
import ExtendedPropertiesColumns from '../../../android/provider/CalendarContract/ExtendedPropertiesColumns';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
export default class ExtendedProperties implements BaseColumns, ExtendedPropertiesColumns, EventsColumns {
    public static class: Class<ExtendedProperties>;
    public static CONTENT_URI: Uri;
}

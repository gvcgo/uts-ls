import EventsColumns from '../../../android/provider/CalendarContract/EventsColumns';
import SyncColumns from '../../../android/provider/CalendarContract/SyncColumns';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import CalendarColumns from '../../../android/provider/CalendarContract/CalendarColumns';
export default class Events implements BaseColumns, SyncColumns, EventsColumns, CalendarColumns {
    public static class: Class<Events>;
    public static CONTENT_EXCEPTION_URI: Uri;
    public static CONTENT_URI: Uri;
    public static ENTERPRISE_CONTENT_URI: Uri;
}

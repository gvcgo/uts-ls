import SyncColumns from '../../../android/provider/CalendarContract/SyncColumns';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import CalendarColumns from '../../../android/provider/CalendarContract/CalendarColumns';
export default class Calendars implements BaseColumns, SyncColumns, CalendarColumns {
    public static class: Class<Calendars>;
    public static DEFAULT_SORT_ORDER: string;
    public static CALENDAR_LOCATION: string;
    public static CONTENT_URI: Uri;
    public static NAME: string;
    public static ENTERPRISE_CONTENT_URI: Uri;
}

import EventsColumns from '../../../android/provider/CalendarContract/EventsColumns';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import CalendarAlertsColumns from '../../../android/provider/CalendarContract/CalendarAlertsColumns';
import CalendarColumns from '../../../android/provider/CalendarContract/CalendarColumns';
export default class CalendarAlerts implements BaseColumns, CalendarAlertsColumns, EventsColumns, CalendarColumns {
    public static class: Class<CalendarAlerts>;
    public static CONTENT_URI_BY_INSTANCE: Uri;
    public static CONTENT_URI: Uri;
}

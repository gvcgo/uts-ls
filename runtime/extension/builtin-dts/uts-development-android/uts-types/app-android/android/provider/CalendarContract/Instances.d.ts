import EventsColumns from '../../../android/provider/CalendarContract/EventsColumns';
import ContentResolver from '../../../android/content/ContentResolver';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import CalendarColumns from '../../../android/provider/CalendarContract/CalendarColumns';
import Cursor from '../../../android/database/Cursor';
export default class Instances implements BaseColumns, EventsColumns, CalendarColumns {
    public static class: Class<Instances>;
    public static START_DAY: string;
    public static CONTENT_BY_DAY_URI: Uri;
    public static CONTENT_SEARCH_URI: Uri;
    public static END: string;
    public static CONTENT_SEARCH_BY_DAY_URI: Uri;
    public static ENTERPRISE_CONTENT_SEARCH_BY_DAY_URI: Uri;
    public static END_DAY: string;
    public static ENTERPRISE_CONTENT_SEARCH_URI: Uri;
    public static BEGIN: string;
    public static CONTENT_URI: Uri;
    public static END_MINUTE: string;
    public static EVENT_ID: string;
    public static ENTERPRISE_CONTENT_BY_DAY_URI: Uri;
    public static ENTERPRISE_CONTENT_URI: Uri;
    public static START_MINUTE: string;
    public static query(param0: ContentResolver, param1: string[], param2: number, param3: number, param4: string): Cursor;
    public static query(param0: ContentResolver, param1: string[], param2: number, param3: number): Cursor;
}

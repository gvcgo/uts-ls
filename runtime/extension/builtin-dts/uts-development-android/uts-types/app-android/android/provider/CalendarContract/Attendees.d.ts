import EventsColumns from '../../../android/provider/CalendarContract/EventsColumns';
import ContentResolver from '../../../android/content/ContentResolver';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import AttendeesColumns from '../../../android/provider/CalendarContract/AttendeesColumns';
import Cursor from '../../../android/database/Cursor';
export default class Attendees implements BaseColumns, AttendeesColumns, EventsColumns {
    public static class: Class<Attendees>;
    public static CONTENT_URI: Uri;
    public static query(param0: ContentResolver, param1: number, param2: string[]): Cursor;
}

import ContentResolver from '../../../android/content/ContentResolver';
import EventDaysColumns from '../../../android/provider/CalendarContract/EventDaysColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import Cursor from '../../../android/database/Cursor';
export default class EventDays implements EventDaysColumns {
    public static class: Class<EventDays>;
    public static CONTENT_URI: Uri;
    public static query(param0: ContentResolver, param1: number, param2: number, param3: string[]): Cursor;
}

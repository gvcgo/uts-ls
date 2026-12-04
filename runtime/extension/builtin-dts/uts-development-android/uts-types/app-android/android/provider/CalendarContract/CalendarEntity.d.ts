import EntityIterator from '../../../android/content/EntityIterator';
import SyncColumns from '../../../android/provider/CalendarContract/SyncColumns';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import CalendarColumns from '../../../android/provider/CalendarContract/CalendarColumns';
import Cursor from '../../../android/database/Cursor';
export default class CalendarEntity implements BaseColumns, SyncColumns, CalendarColumns {
    public static class: Class<CalendarEntity>;
    public static CONTENT_URI: Uri;
    public static newEntityIterator(param0: Cursor): EntityIterator;
}

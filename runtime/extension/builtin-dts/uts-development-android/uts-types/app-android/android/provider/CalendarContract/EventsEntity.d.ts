import EventsColumns from '../../../android/provider/CalendarContract/EventsColumns';
import EntityIterator from '../../../android/content/EntityIterator';
import ContentResolver from '../../../android/content/ContentResolver';
import SyncColumns from '../../../android/provider/CalendarContract/SyncColumns';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import ContentProviderClient from '../../../android/content/ContentProviderClient';
import Class from '../../../java/lang/Class';
import Cursor from '../../../android/database/Cursor';
export default class EventsEntity implements BaseColumns, SyncColumns, EventsColumns {
    public static class: Class<EventsEntity>;
    public static CONTENT_URI: Uri;
    public static newEntityIterator(param0: Cursor, param1: ContentResolver): EntityIterator;
    public static newEntityIterator(param0: Cursor, param1: ContentProviderClient): EntityIterator;
}

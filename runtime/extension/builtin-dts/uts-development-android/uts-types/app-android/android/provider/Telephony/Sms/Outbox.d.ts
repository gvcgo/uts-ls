import TextBasedSmsColumns from '../../../../android/provider/Telephony/TextBasedSmsColumns';
import BaseColumns from '../../../../android/provider/BaseColumns';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class Outbox implements BaseColumns, TextBasedSmsColumns {
    public static class: Class<Outbox>;
    public static DEFAULT_SORT_ORDER: string;
    public static CONTENT_URI: Uri;
}

import TextBasedSmsColumns from '../../../../android/provider/Telephony/TextBasedSmsColumns';
import BaseColumns from '../../../../android/provider/BaseColumns';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class Conversations implements BaseColumns, TextBasedSmsColumns {
    public static class: Class<Conversations>;
    public static DEFAULT_SORT_ORDER: string;
    public static MESSAGE_COUNT: string;
    public static SNIPPET: string;
    public static CONTENT_URI: Uri;
}

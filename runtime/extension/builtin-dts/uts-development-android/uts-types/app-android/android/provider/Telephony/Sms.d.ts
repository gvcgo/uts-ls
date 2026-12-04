import Context from '../../../android/content/Context';
import Intents from '../../../android/provider/Telephony/Sms/Intents';
import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Inbox from '../../../android/provider/Telephony/Sms/Inbox';
import Conversations from '../../../android/provider/Telephony/Sms/Conversations';
import Outbox from '../../../android/provider/Telephony/Sms/Outbox';
import Draft from '../../../android/provider/Telephony/Sms/Draft';
import TextBasedSmsColumns from '../../../android/provider/Telephony/TextBasedSmsColumns';
import Sent from '../../../android/provider/Telephony/Sms/Sent';
import Class from '../../../java/lang/Class';
export default class Sms implements BaseColumns, TextBasedSmsColumns {
    public static class: Class<Sms>;
    public static DEFAULT_SORT_ORDER: string;
    public static CONTENT_URI: Uri;
    static Draft: typeof Draft;
    static Outbox: typeof Outbox;
    static Intents: typeof Intents;
    static Conversations: typeof Conversations;
    static Inbox: typeof Inbox;
    static Sent: typeof Sent;
    public static getDefaultSmsPackage(param0: Context): string;
}

import Rate from '../../../android/provider/Telephony/Mms/Rate';
import Inbox from '../../../android/provider/Telephony/Mms/Inbox';
import Draft from '../../../android/provider/Telephony/Mms/Draft';
import Addr from '../../../android/provider/Telephony/Mms/Addr';
import Uri from '../../../android/net/Uri';
import Sent from '../../../android/provider/Telephony/Mms/Sent';
import Part from '../../../android/provider/Telephony/Mms/Part';
import BaseMmsColumns from '../../../android/provider/Telephony/BaseMmsColumns';
import Class from '../../../java/lang/Class';
import Intents from '../../../android/provider/Telephony/Mms/Intents';
import Outbox from '../../../android/provider/Telephony/Mms/Outbox';
export default class Mms implements BaseMmsColumns {
    public static class: Class<Mms>;
    public static DEFAULT_SORT_ORDER: string;
    public static CONTENT_URI: Uri;
    public static REPORT_STATUS_URI: Uri;
    public static REPORT_REQUEST_URI: Uri;
    static Rate: typeof Rate;
    static Outbox: typeof Outbox;
    static Addr: typeof Addr;
    static Draft: typeof Draft;
    static Part: typeof Part;
    static Intents: typeof Intents;
    static Inbox: typeof Inbox;
    static Sent: typeof Sent;
}

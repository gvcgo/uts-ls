import BaseColumns from '../../../../android/provider/BaseColumns';
import Uri from '../../../../android/net/Uri';
import Class from '../../../../java/lang/Class';
export default class PendingMessages implements BaseColumns {
    public static class: Class<PendingMessages>;
    public static LAST_TRY: string;
    public static RETRY_INDEX: string;
    public static ERROR_CODE: string;
    public static ERROR_TYPE: string;
    public static CONTENT_URI: Uri;
    public static MSG_ID: string;
    public static DUE_TIME: string;
    public static SUBSCRIPTION_ID: string;
    public static MSG_TYPE: string;
    public static PROTO_TYPE: string;
}

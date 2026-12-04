import BaseColumns from '../../../android/provider/BaseColumns';
import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import PendingMessages from '../../../android/provider/Telephony/MmsSms/PendingMessages';
export default class MmsSms implements BaseColumns {
    public static class: Class<MmsSms>;
    public static ERR_TYPE_MMS_PROTO_PERMANENT: number;
    public static SMS_PROTO: number;
    public static TYPE_DISCRIMINATOR_COLUMN: string;
    public static ERR_TYPE_TRANSPORT_FAILURE: number;
    public static CONTENT_DRAFT_URI: Uri;
    public static ERR_TYPE_GENERIC_PERMANENT: number;
    public static CONTENT_CONVERSATIONS_URI: Uri;
    public static ERR_TYPE_MMS_PROTO_TRANSIENT: number;
    public static CONTENT_FILTER_BYPHONE_URI: Uri;
    public static NO_ERROR: number;
    public static ERR_TYPE_SMS_PROTO_PERMANENT: number;
    public static CONTENT_URI: Uri;
    public static MMS_PROTO: number;
    public static CONTENT_UNDELIVERED_URI: Uri;
    public static ERR_TYPE_GENERIC: number;
    public static SEARCH_URI: Uri;
    public static ERR_TYPE_SMS_PROTO_TRANSIENT: number;
    public static CONTENT_LOCKED_URI: Uri;
    static PendingMessages: typeof PendingMessages;
}

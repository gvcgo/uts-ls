import InitializationErrors from '../../../android/telephony/mbms/MbmsErrors/InitializationErrors';
import GeneralErrors from '../../../android/telephony/mbms/MbmsErrors/GeneralErrors';
import GroupCallErrors from '../../../android/telephony/mbms/MbmsErrors/GroupCallErrors';
import DownloadErrors from '../../../android/telephony/mbms/MbmsErrors/DownloadErrors';
import StreamingErrors from '../../../android/telephony/mbms/MbmsErrors/StreamingErrors';
import Class from '../../../java/lang/Class';
export default class MbmsErrors {
    public static class: Class<MbmsErrors>;
    public static ERROR_NO_UNIQUE_MIDDLEWARE: number;
    public static SUCCESS: number;
    public static UNKNOWN: number;
    public static ERROR_MIDDLEWARE_LOST: number;
    public static ERROR_MIDDLEWARE_NOT_BOUND: number;
    static StreamingErrors: typeof StreamingErrors;
    static GeneralErrors: typeof GeneralErrors;
    static GroupCallErrors: typeof GroupCallErrors;
    static DownloadErrors: typeof DownloadErrors;
    static InitializationErrors: typeof InitializationErrors;
}

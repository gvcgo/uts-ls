import Uri from '../../../android/net/Uri';
import Class from '../../../java/lang/Class';
import StreamingServiceInfo from '../../../android/telephony/mbms/StreamingServiceInfo';
import AutoCloseable from '../../../java/lang/AutoCloseable';
export default class StreamingService implements AutoCloseable {
    public static class: Class<StreamingService>;
    public static UNICAST_METHOD: number;
    public static REASON_NOT_CONNECTED_TO_HOMECARRIER_LTE: number;
    public static STATE_STALLED: number;
    public static REASON_BY_USER_REQUEST: number;
    public static REASON_LEFT_MBMS_BROADCAST_AREA: number;
    public static REASON_OUT_OF_MEMORY: number;
    public static REASON_NONE: number;
    public static STATE_STOPPED: number;
    public static BROADCAST_METHOD: number;
    public static REASON_END_OF_SESSION: number;
    public static REASON_FREQUENCY_CONFLICT: number;
    public static STATE_STARTED: number;
    public constructor();
    public close(): void;
    public getPlaybackUri(): Uri;
    public getInfo(): StreamingServiceInfo;
}

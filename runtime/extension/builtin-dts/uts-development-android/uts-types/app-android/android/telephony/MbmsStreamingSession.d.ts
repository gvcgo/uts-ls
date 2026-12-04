import Context from '../../android/content/Context';
import Executor from '../../java/util/concurrent/Executor';
import MbmsStreamingSessionCallback from '../../android/telephony/mbms/MbmsStreamingSessionCallback';
import AutoCloseable from '../../java/lang/AutoCloseable';
import List from '../../java/util/List';
import StreamingService from '../../android/telephony/mbms/StreamingService';
import Class from '../../java/lang/Class';
import StreamingServiceInfo from '../../android/telephony/mbms/StreamingServiceInfo';
import StreamingServiceCallback from '../../android/telephony/mbms/StreamingServiceCallback';
export default class MbmsStreamingSession implements AutoCloseable {
    public static class: Class<MbmsStreamingSession>;
    public startStreaming(param0: StreamingServiceInfo, param1: Executor, param2: StreamingServiceCallback): StreamingService;
    public close(): void;
    public requestUpdateStreamingServices(param0: List<any>): void;
    public static create(param0: Context, param1: Executor, param2: MbmsStreamingSessionCallback): MbmsStreamingSession;
    public static create(param0: Context, param1: Executor, param2: number, param3: MbmsStreamingSessionCallback): MbmsStreamingSession;
}

import LogSessionId from '../../../android/media/metrics/LogSessionId';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import AutoCloseable from '../../../java/lang/AutoCloseable';
export default class RecordingSession implements AutoCloseable {
    public static class: Class<RecordingSession>;
    public constructor();
    public equals(param0: Object): boolean;
    public getSessionId(): LogSessionId;
    public close(): void;
    public hashCode(): number;
}

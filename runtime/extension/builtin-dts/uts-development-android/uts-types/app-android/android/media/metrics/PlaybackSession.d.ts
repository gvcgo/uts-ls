import TrackChangeEvent from '../../../android/media/metrics/TrackChangeEvent';
import LogSessionId from '../../../android/media/metrics/LogSessionId';
import PlaybackMetrics from '../../../android/media/metrics/PlaybackMetrics';
import PlaybackErrorEvent from '../../../android/media/metrics/PlaybackErrorEvent';
import AutoCloseable from '../../../java/lang/AutoCloseable';
import PlaybackStateEvent from '../../../android/media/metrics/PlaybackStateEvent';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import NetworkEvent from '../../../android/media/metrics/NetworkEvent';
export default class PlaybackSession implements AutoCloseable {
    public static class: Class<PlaybackSession>;
    public constructor();
    public reportNetworkEvent(param0: NetworkEvent): void;
    public equals(param0: Object): boolean;
    public getSessionId(): LogSessionId;
    public reportPlaybackStateEvent(param0: PlaybackStateEvent): void;
    public reportPlaybackMetrics(param0: PlaybackMetrics): void;
    public reportTrackChangeEvent(param0: TrackChangeEvent): void;
    public close(): void;
    public reportPlaybackErrorEvent(param0: PlaybackErrorEvent): void;
    public hashCode(): number;
}

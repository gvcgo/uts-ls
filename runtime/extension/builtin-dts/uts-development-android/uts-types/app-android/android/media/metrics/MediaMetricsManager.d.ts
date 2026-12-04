import Class from '../../../java/lang/Class';
import RecordingSession from '../../../android/media/metrics/RecordingSession';
import PlaybackSession from '../../../android/media/metrics/PlaybackSession';
export default class MediaMetricsManager {
    public static class: Class<MediaMetricsManager>;
    public static INVALID_TIMESTAMP: number;
    public constructor();
    public createRecordingSession(): RecordingSession;
    public createPlaybackSession(): PlaybackSession;
}

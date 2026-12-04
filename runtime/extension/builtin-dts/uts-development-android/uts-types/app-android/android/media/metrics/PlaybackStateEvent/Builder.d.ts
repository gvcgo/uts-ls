import Bundle from '../../../../android/os/Bundle';
import Class from '../../../../java/lang/Class';
import PlaybackStateEvent from '../../../../android/media/metrics/PlaybackStateEvent';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setMetricsBundle(param0: Bundle): Builder;
    public build(): PlaybackStateEvent;
    public setTimeSinceCreatedMillis(param0: number): Builder;
    public setState(param0: number): Builder;
}

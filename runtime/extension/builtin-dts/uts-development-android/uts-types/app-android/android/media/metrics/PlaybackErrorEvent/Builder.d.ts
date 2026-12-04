import Bundle from '../../../../android/os/Bundle';
import Class from '../../../../java/lang/Class';
import PlaybackErrorEvent from '../../../../android/media/metrics/PlaybackErrorEvent';
import Exception from '../../../../java/lang/Exception';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setTimeSinceCreatedMillis(param0: number): Builder;
    public setSubErrorCode(param0: number): Builder;
    public setMetricsBundle(param0: Bundle): Builder;
    public setException(param0: Exception): Builder;
    public build(): PlaybackErrorEvent;
    public setErrorCode(param0: number): Builder;
}

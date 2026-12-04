import Bundle from '../../../../android/os/Bundle';
import PlaybackMetrics from '../../../../android/media/metrics/PlaybackMetrics';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setPlayerName(param0: string): Builder;
    public setContentType(param0: number): Builder;
    public setDrmType(param0: number): Builder;
    public setDrmSessionId(param0: number[]): Builder;
    public setNetworkTransferDurationMillis(param0: number): Builder;
    public setPlayerVersion(param0: string): Builder;
    public build(): PlaybackMetrics;
    public setVideoFramesDropped(param0: number): Builder;
    public setStreamType(param0: number): Builder;
    public setMediaDurationMillis(param0: number): Builder;
    public setAudioUnderrunCount(param0: number): Builder;
    public setMetricsBundle(param0: Bundle): Builder;
    public setLocalBytesRead(param0: number): Builder;
    public setStreamSource(param0: number): Builder;
    public setPlaybackType(param0: number): Builder;
    public setVideoFramesPlayed(param0: number): Builder;
    public addExperimentId(param0: number): Builder;
    public setNetworkBytesRead(param0: number): Builder;
}

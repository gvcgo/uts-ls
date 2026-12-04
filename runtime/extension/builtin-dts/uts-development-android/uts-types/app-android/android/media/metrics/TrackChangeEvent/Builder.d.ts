import TrackChangeEvent from '../../../../android/media/metrics/TrackChangeEvent';
import Bundle from '../../../../android/os/Bundle';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: number);
    public setTimeSinceCreatedMillis(param0: number): Builder;
    public setSampleMimeType(param0: string): Builder;
    public setMetricsBundle(param0: Bundle): Builder;
    public setLanguage(param0: string): Builder;
    public setAudioSampleRate(param0: number): Builder;
    public setContainerMimeType(param0: string): Builder;
    public setHeight(param0: number): Builder;
    public setTrackChangeReason(param0: number): Builder;
    public setBitrate(param0: number): Builder;
    public setVideoFrameRate(param0: number): Builder;
    public setChannelCount(param0: number): Builder;
    public setCodecName(param0: string): Builder;
    public setLanguageRegion(param0: string): Builder;
    public build(): TrackChangeEvent;
    public setWidth(param0: number): Builder;
    public setTrackState(param0: number): Builder;
}

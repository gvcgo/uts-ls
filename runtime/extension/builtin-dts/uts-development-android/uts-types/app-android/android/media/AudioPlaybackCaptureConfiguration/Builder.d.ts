import AudioPlaybackCaptureConfiguration from '../../../android/media/AudioPlaybackCaptureConfiguration';
import MediaProjection from '../../../android/media/projection/MediaProjection';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: MediaProjection);
    public addMatchingUid(param0: number): Builder;
    public excludeUsage(param0: number): Builder;
    public addMatchingUsage(param0: number): Builder;
    public build(): AudioPlaybackCaptureConfiguration;
    public excludeUid(param0: number): Builder;
}

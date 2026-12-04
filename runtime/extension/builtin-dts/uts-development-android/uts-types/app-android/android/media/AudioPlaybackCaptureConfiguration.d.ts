import Builder from '../../android/media/AudioPlaybackCaptureConfiguration/Builder';
import MediaProjection from '../../android/media/projection/MediaProjection';
import Class from '../../java/lang/Class';
export default class AudioPlaybackCaptureConfiguration {
    public static class: Class<AudioPlaybackCaptureConfiguration>;
    static Builder: typeof Builder;
    public getMatchingUids(): number[];
    public getMediaProjection(): MediaProjection;
    public getExcludeUsages(): number[];
    public getExcludeUids(): number[];
    public getMatchingUsages(): number[];
}

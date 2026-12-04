import TrackResult from '../../androidtranscoder/utils/MediaExtractorUtils/TrackResult';
import Class from '../../java/lang/Class';
import MediaExtractor from '../../android/media/MediaExtractor';
export default class MediaExtractorUtils {
    public static class: Class<MediaExtractorUtils>;
    static TrackResult: typeof TrackResult;
    public static getFirstVideoAndAudioTrack(param0: MediaExtractor): TrackResult;
}

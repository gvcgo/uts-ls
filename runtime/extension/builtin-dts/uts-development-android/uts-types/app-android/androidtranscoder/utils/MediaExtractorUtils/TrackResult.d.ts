import 1 from '../../../androidtranscoder/utils/MediaExtractorUtils/1';
import MediaFormat from '../../../android/media/MediaFormat';
import Class from '../../../java/lang/Class';
export default class TrackResult {
    public static class: Class<TrackResult>;
    public mVideoTrackMime: string;
    public mAudioTrackIndex: number;
    public mAudioTrackFormat: MediaFormat;
    public mAudioTrackMime: string;
    public mVideoTrackFormat: MediaFormat;
    public mVideoTrackIndex: number;
    public constructor(param0: any);
}

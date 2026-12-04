import TrackTranscoder from '../../androidtranscoder/engine/TrackTranscoder';
import FileDescriptor from '../../java/io/FileDescriptor';
import ProgressCallback from '../../androidtranscoder/engine/MediaTranscoderEngine/ProgressCallback';
import MediaMuxer from '../../android/media/MediaMuxer';
import Class from '../../java/lang/Class';
import MediaFormatStrategy from '../../androidtranscoder/format/MediaFormatStrategy';
import MediaExtractor from '../../android/media/MediaExtractor';
export default class MediaTranscoderEngine {
    public static class: Class<MediaTranscoderEngine>;
    static ProgressCallback: typeof ProgressCallback;
    public constructor();
    public transcodeVideo(param0: string, param1: MediaFormatStrategy): void;
    public setProgressCallback(param0: ProgressCallback): void;
    public setDataSource(param0: FileDescriptor): void;
    public getProgressCallback(): ProgressCallback;
    public getProgress(): number;
}

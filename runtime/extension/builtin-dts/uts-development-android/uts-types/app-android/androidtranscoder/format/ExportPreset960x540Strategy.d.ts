import MediaFormat from '../../android/media/MediaFormat';
import Class from '../../java/lang/Class';
import MediaFormatStrategy from '../../androidtranscoder/format/MediaFormatStrategy';
export default class ExportPreset960x540Strategy implements MediaFormatStrategy {
    public static class: Class<ExportPreset960x540Strategy>;
    public constructor();
    public createVideoOutputFormat(param0: MediaFormat): MediaFormat;
    public createAudioOutputFormat(param0: MediaFormat): MediaFormat;
}

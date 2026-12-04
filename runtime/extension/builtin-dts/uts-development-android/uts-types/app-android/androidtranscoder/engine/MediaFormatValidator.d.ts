import MediaFormat from '../../android/media/MediaFormat';
import Class from '../../java/lang/Class';
export default class MediaFormatValidator {
    public static class: Class<MediaFormatValidator>;
    public constructor();
    public static validateVideoOutputFormat(param0: MediaFormat): void;
    public static validateAudioOutputFormat(param0: MediaFormat): void;
}

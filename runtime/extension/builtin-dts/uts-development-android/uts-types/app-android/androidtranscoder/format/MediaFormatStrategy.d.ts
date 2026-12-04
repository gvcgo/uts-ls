import MediaFormat from '../../android/media/MediaFormat';
import Class from '../../java/lang/Class';
export default interface MediaFormatStrategy {
    createVideoOutputFormat(param0: MediaFormat): MediaFormat;
    createAudioOutputFormat(param0: MediaFormat): MediaFormat;
}

import MediaFormat from '../../android/media/MediaFormat';
import Class from '../../java/lang/Class';
import MediaFormatStrategy from '../../androidtranscoder/format/MediaFormatStrategy';
export default class Android720pFormatStrategy implements MediaFormatStrategy {
    public static class: Class<Android720pFormatStrategy>;
    public static AUDIO_BITRATE_AS_IS: number;
    public static AUDIO_CHANNELS_AS_IS: number;
    public constructor(param0: number, param1: number);
    public createVideoOutputFormat(param0: MediaFormat): MediaFormat;
    public createAudioOutputFormat(param0: MediaFormat): MediaFormat;
}

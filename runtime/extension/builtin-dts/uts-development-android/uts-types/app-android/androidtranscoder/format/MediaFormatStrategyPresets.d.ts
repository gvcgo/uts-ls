import Class from '../../java/lang/Class';
import MediaFormatStrategy from '../../androidtranscoder/format/MediaFormatStrategy';
export default class MediaFormatStrategyPresets {
    public static class: Class<MediaFormatStrategyPresets>;
    public static EXPORT_PRESET_960x540: MediaFormatStrategy;
    public static AUDIO_BITRATE_AS_IS: number;
    public static AUDIO_CHANNELS_AS_IS: number;
    public static createAndroid720pStrategy(param0: number, param1: number): MediaFormatStrategy;
    public static createExportPreset960x540Strategy(): MediaFormatStrategy;
}

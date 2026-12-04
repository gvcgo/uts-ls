import Format from '../../android/media/AudioMetadata/Format';
import Key from '../../android/media/AudioMetadata/Key';
import AudioMetadataMap from '../../android/media/AudioMetadataMap';
import Class from '../../java/lang/Class';
export default class AudioMetadata {
    public static class: Class<AudioMetadata>;
    static Format: typeof Format;
    static Key: typeof Key;
    public static createMap(): AudioMetadataMap;
}

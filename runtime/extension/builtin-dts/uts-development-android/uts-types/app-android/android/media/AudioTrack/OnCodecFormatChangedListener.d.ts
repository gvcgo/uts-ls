import AudioMetadataReadMap from '../../../android/media/AudioMetadataReadMap';
import Class from '../../../java/lang/Class';
import AudioTrack from '../../../android/media/AudioTrack';
export default interface OnCodecFormatChangedListener {
    onCodecFormatChanged(param0: AudioTrack, param1: AudioMetadataReadMap): void;
}

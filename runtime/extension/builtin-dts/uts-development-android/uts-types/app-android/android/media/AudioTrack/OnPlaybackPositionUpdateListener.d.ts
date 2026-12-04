import Class from '../../../java/lang/Class';
import AudioTrack from '../../../android/media/AudioTrack';
export default interface OnPlaybackPositionUpdateListener {
    onPeriodicNotification(param0: AudioTrack): void;
    onMarkerReached(param0: AudioTrack): void;
}

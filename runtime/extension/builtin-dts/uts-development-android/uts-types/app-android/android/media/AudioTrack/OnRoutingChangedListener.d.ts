import AudioRouting from '../../../android/media/AudioRouting';
import Class from '../../../java/lang/Class';
import AudioTrack from '../../../android/media/AudioTrack';
import OnRoutingChangedListener from '../../../android/media/AudioRouting/OnRoutingChangedListener';
export default interface OnRoutingChangedListener extends OnRoutingChangedListener {
    onRoutingChanged(param0: AudioRouting): void;
    onRoutingChanged(param0: AudioTrack): void;
}

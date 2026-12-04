import AudioRouting from '../../../android/media/AudioRouting';
import Class from '../../../java/lang/Class';
export default interface OnRoutingChangedListener {
    onRoutingChanged(param0: AudioRouting): void;
}

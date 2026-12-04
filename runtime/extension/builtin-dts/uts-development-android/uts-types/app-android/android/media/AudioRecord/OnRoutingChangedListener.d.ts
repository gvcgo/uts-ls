import AudioRouting from '../../../android/media/AudioRouting';
import AudioRecord from '../../../android/media/AudioRecord';
import Class from '../../../java/lang/Class';
import OnRoutingChangedListener from '../../../android/media/AudioRouting/OnRoutingChangedListener';
export default interface OnRoutingChangedListener extends OnRoutingChangedListener {
    onRoutingChanged(param0: AudioRouting): void;
    onRoutingChanged(param0: AudioRecord): void;
}

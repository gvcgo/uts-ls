import Class from '../../../java/lang/Class';
import AudioDeviceInfo from '../../../android/media/AudioDeviceInfo';
export default interface OnCommunicationDeviceChangedListener {
    onCommunicationDeviceChanged(param0: AudioDeviceInfo): void;
}

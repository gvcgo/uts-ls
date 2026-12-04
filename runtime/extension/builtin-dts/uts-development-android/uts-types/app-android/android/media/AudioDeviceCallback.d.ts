import Class from '../../java/lang/Class';
import AudioDeviceInfo from '../../android/media/AudioDeviceInfo';
export default class AudioDeviceCallback {
    public static class: Class<AudioDeviceCallback>;
    public constructor();
    public onAudioDevicesRemoved(param0: AudioDeviceInfo[]): void;
    public onAudioDevicesAdded(param0: AudioDeviceInfo[]): void;
}

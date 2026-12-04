import Handler from '../../android/os/Handler';
import Class from '../../java/lang/Class';
import AudioDeviceInfo from '../../android/media/AudioDeviceInfo';
import OnRoutingChangedListener from '../../android/media/AudioRouting/OnRoutingChangedListener';
export default interface AudioRouting {
    static OnRoutingChangedListener: typeof OnRoutingChangedListener;
    setPreferredDevice(param0: AudioDeviceInfo): boolean;
    removeOnRoutingChangedListener(param0: OnRoutingChangedListener): void;
    getPreferredDevice(): AudioDeviceInfo;
    getRoutedDevice(): AudioDeviceInfo;
    addOnRoutingChangedListener(param0: OnRoutingChangedListener, param1: Handler): void;
}

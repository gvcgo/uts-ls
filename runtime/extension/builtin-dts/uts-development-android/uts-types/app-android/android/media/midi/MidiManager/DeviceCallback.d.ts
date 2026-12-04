import Class from '../../../../java/lang/Class';
import MidiDeviceStatus from '../../../../android/media/midi/MidiDeviceStatus';
import MidiDeviceInfo from '../../../../android/media/midi/MidiDeviceInfo';
export default class DeviceCallback {
    public static class: Class<DeviceCallback>;
    public constructor();
    public onDeviceStatusChanged(param0: MidiDeviceStatus): void;
    public onDeviceAdded(param0: MidiDeviceInfo): void;
    public onDeviceRemoved(param0: MidiDeviceInfo): void;
}

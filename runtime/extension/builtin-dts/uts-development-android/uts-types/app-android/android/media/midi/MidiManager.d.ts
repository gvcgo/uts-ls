import BluetoothDevice from '../../../android/bluetooth/BluetoothDevice';
import DeviceCallback from '../../../android/media/midi/MidiManager/DeviceCallback';
import OnDeviceOpenedListener from '../../../android/media/midi/MidiManager/OnDeviceOpenedListener';
import Handler from '../../../android/os/Handler';
import Class from '../../../java/lang/Class';
import MidiDeviceInfo from '../../../android/media/midi/MidiDeviceInfo';
export default class MidiManager {
    public static class: Class<MidiManager>;
    static OnDeviceOpenedListener: typeof OnDeviceOpenedListener;
    static DeviceCallback: typeof DeviceCallback;
    public constructor();
    public openDevice(param0: MidiDeviceInfo, param1: OnDeviceOpenedListener, param2: Handler): void;
    public openBluetoothDevice(param0: BluetoothDevice, param1: OnDeviceOpenedListener, param2: Handler): void;
    public registerDeviceCallback(param0: DeviceCallback, param1: Handler): void;
    public unregisterDeviceCallback(param0: DeviceCallback): void;
    public getDevices(): MidiDeviceInfo[];
}

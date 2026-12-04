import BluetoothDevice from '../../android/bluetooth/BluetoothDevice';
import ParcelFileDescriptor from '../../android/os/ParcelFileDescriptor';
import BluetoothHealthAppConfiguration from '../../android/bluetooth/BluetoothHealthAppConfiguration';
import Class from '../../java/lang/Class';
export default class BluetoothHealthCallback {
    public static class: Class<BluetoothHealthCallback>;
    public constructor();
    public onHealthAppConfigurationStatusChange(param0: BluetoothHealthAppConfiguration, param1: number): void;
    public onHealthChannelStateChange(param0: BluetoothHealthAppConfiguration, param1: BluetoothDevice, param2: number, param3: number, param4: ParcelFileDescriptor, param5: number): void;
}

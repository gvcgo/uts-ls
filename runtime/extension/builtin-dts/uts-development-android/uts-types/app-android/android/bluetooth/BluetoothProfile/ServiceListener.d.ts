import Class from '../../../java/lang/Class';
import BluetoothProfile from '../../../android/bluetooth/BluetoothProfile';
export default interface ServiceListener {
    onServiceConnected(param0: number, param1: BluetoothProfile): void;
    onServiceDisconnected(param0: number): void;
}

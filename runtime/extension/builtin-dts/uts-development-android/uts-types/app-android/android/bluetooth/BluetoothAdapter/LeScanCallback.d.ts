import BluetoothDevice from '../../../android/bluetooth/BluetoothDevice';
import Class from '../../../java/lang/Class';
export default interface LeScanCallback {
    onLeScan(param0: BluetoothDevice, param1: number, param2: number[]): void;
}

import BluetoothDevice from '../../android/bluetooth/BluetoothDevice';
import Context from '../../android/content/Context';
import List from '../../java/util/List';
import BluetoothAdapter from '../../android/bluetooth/BluetoothAdapter';
import Class from '../../java/lang/Class';
import BluetoothGattServer from '../../android/bluetooth/BluetoothGattServer';
import BluetoothGattServerCallback from '../../android/bluetooth/BluetoothGattServerCallback';
export default class BluetoothManager {
    public static class: Class<BluetoothManager>;
    public constructor();
    public getDevicesMatchingConnectionStates(param0: number, param1: number[]): List<any>;
    public getAdapter(): BluetoothAdapter;
    public getConnectionState(param0: BluetoothDevice, param1: number): number;
    public openGattServer(param0: Context, param1: BluetoothGattServerCallback): BluetoothGattServer;
    public getConnectedDevices(param0: number): List<any>;
}

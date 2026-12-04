import BluetoothDevice from '../../android/bluetooth/BluetoothDevice';
import BluetoothGattService from '../../android/bluetooth/BluetoothGattService';
import BluetoothGattCharacteristic from '../../android/bluetooth/BluetoothGattCharacteristic';
import UUID from '../../java/util/UUID';
import List from '../../java/util/List';
import Class from '../../java/lang/Class';
import BluetoothProfile from '../../android/bluetooth/BluetoothProfile';
export default class BluetoothGattServer implements BluetoothProfile {
    public static class: Class<BluetoothGattServer>;
    public constructor();
    public getServices(): List<any>;
    public getService(param0: UUID): BluetoothGattService;
    public getDevicesMatchingConnectionStates(param0: number[]): List<any>;
    public readPhy(param0: BluetoothDevice): void;
    public setPreferredPhy(param0: BluetoothDevice, param1: number, param2: number, param3: number): void;
    public close(): void;
    public removeService(param0: BluetoothGattService): boolean;
    public sendResponse(param0: BluetoothDevice, param1: number, param2: number, param3: number, param4: number[]): boolean;
    public clearServices(): void;
    public connect(param0: BluetoothDevice, param1: boolean): boolean;
    public addService(param0: BluetoothGattService): boolean;
    public notifyCharacteristicChanged(param0: BluetoothDevice, param1: BluetoothGattCharacteristic, param2: boolean): boolean;
    public getConnectedDevices(): List<any>;
    public cancelConnection(param0: BluetoothDevice): void;
    public getConnectionState(param0: BluetoothDevice): number;
}

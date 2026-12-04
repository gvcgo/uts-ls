import BluetoothDevice from '../../android/bluetooth/BluetoothDevice';
import BluetoothGattDescriptor from '../../android/bluetooth/BluetoothGattDescriptor';
import BluetoothGattService from '../../android/bluetooth/BluetoothGattService';
import BluetoothGattCharacteristic from '../../android/bluetooth/BluetoothGattCharacteristic';
import Class from '../../java/lang/Class';
export default class BluetoothGattServerCallback {
    public static class: Class<BluetoothGattServerCallback>;
    public constructor();
    public onServiceAdded(param0: number, param1: BluetoothGattService): void;
    public onDescriptorReadRequest(param0: BluetoothDevice, param1: number, param2: number, param3: BluetoothGattDescriptor): void;
    public onNotificationSent(param0: BluetoothDevice, param1: number): void;
    public onMtuChanged(param0: BluetoothDevice, param1: number): void;
    public onDescriptorWriteRequest(param0: BluetoothDevice, param1: number, param2: BluetoothGattDescriptor, param3: boolean, param4: boolean, param5: number, param6: number[]): void;
    public onExecuteWrite(param0: BluetoothDevice, param1: number, param2: boolean): void;
    public onPhyUpdate(param0: BluetoothDevice, param1: number, param2: number, param3: number): void;
    public onConnectionStateChange(param0: BluetoothDevice, param1: number, param2: number): void;
    public onPhyRead(param0: BluetoothDevice, param1: number, param2: number, param3: number): void;
    public onCharacteristicReadRequest(param0: BluetoothDevice, param1: number, param2: number, param3: BluetoothGattCharacteristic): void;
    public onCharacteristicWriteRequest(param0: BluetoothDevice, param1: number, param2: BluetoothGattCharacteristic, param3: boolean, param4: boolean, param5: number, param6: number[]): void;
}

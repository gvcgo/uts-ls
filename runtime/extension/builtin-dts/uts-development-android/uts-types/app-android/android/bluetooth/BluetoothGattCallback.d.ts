import BluetoothGatt from '../../android/bluetooth/BluetoothGatt';
import BluetoothGattDescriptor from '../../android/bluetooth/BluetoothGattDescriptor';
import BluetoothGattCharacteristic from '../../android/bluetooth/BluetoothGattCharacteristic';
import Class from '../../java/lang/Class';
export default class BluetoothGattCallback {
    public static class: Class<BluetoothGattCallback>;
    public constructor();
    public onReadRemoteRssi(param0: BluetoothGatt, param1: number, param2: number): void;
    public onCharacteristicChanged(param0: BluetoothGatt, param1: BluetoothGattCharacteristic): void;
    public onCharacteristicWrite(param0: BluetoothGatt, param1: BluetoothGattCharacteristic, param2: number): void;
    public onPhyUpdate(param0: BluetoothGatt, param1: number, param2: number, param3: number): void;
    public onReliableWriteCompleted(param0: BluetoothGatt, param1: number): void;
    public onCharacteristicRead(param0: BluetoothGatt, param1: BluetoothGattCharacteristic, param2: number): void;
    public onMtuChanged(param0: BluetoothGatt, param1: number, param2: number): void;
    public onServiceChanged(param0: BluetoothGatt): void;
    public onPhyRead(param0: BluetoothGatt, param1: number, param2: number, param3: number): void;
    public onConnectionStateChange(param0: BluetoothGatt, param1: number, param2: number): void;
    public onServicesDiscovered(param0: BluetoothGatt, param1: number): void;
    public onDescriptorRead(param0: BluetoothGatt, param1: BluetoothGattDescriptor, param2: number): void;
    public onDescriptorWrite(param0: BluetoothGatt, param1: BluetoothGattDescriptor, param2: number): void;
}

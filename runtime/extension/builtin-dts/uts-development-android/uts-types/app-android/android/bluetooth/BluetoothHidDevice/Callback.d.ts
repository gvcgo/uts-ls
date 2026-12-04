import BluetoothDevice from '../../../android/bluetooth/BluetoothDevice';
import Class from '../../../java/lang/Class';
export default class Callback {
    public static class: Class<Callback>;
    public constructor();
    public onConnectionStateChanged(param0: BluetoothDevice, param1: number): void;
    public onAppStatusChanged(param0: BluetoothDevice, param1: boolean): void;
    public onGetReport(param0: BluetoothDevice, param1: number, param2: number, param3: number): void;
    public onSetProtocol(param0: BluetoothDevice, param1: number): void;
    public onVirtualCableUnplug(param0: BluetoothDevice): void;
    public onSetReport(param0: BluetoothDevice, param1: number, param2: number, param3: number[]): void;
    public onInterruptData(param0: BluetoothDevice, param1: number, param2: number[]): void;
}

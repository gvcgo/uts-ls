import BluetoothDevice from '../../android/bluetooth/BluetoothDevice';
import List from '../../java/util/List';
import Class from '../../java/lang/Class';
import BluetoothProfile from '../../android/bluetooth/BluetoothProfile';
export default class BluetoothHearingAid implements BluetoothProfile {
    public static class: Class<BluetoothHearingAid>;
    public static ACTION_CONNECTION_STATE_CHANGED: string;
    public constructor();
    public getDevicesMatchingConnectionStates(param0: number[]): List<any>;
    public getConnectedDevices(): List<any>;
    public getConnectionState(param0: BluetoothDevice): number;
}

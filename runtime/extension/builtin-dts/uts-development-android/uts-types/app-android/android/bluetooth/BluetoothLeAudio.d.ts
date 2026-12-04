import BluetoothDevice from '../../android/bluetooth/BluetoothDevice';
import List from '../../java/util/List';
import Class from '../../java/lang/Class';
import BluetoothProfile from '../../android/bluetooth/BluetoothProfile';
import AutoCloseable from '../../java/lang/AutoCloseable';
export default class BluetoothLeAudio implements BluetoothProfile, AutoCloseable {
    public static class: Class<BluetoothLeAudio>;
    public static ACTION_LE_AUDIO_CONNECTION_STATE_CHANGED: string;
    public constructor();
    protected finalize(): void;
    public getDevicesMatchingConnectionStates(param0: number[]): List<any>;
    public getConnectedDevices(): List<any>;
    public close(): void;
    public getConnectionState(param0: BluetoothDevice): number;
}

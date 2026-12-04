import BluetoothDevice from '../../android/bluetooth/BluetoothDevice';
import List from '../../java/util/List';
import Class from '../../java/lang/Class';
import BluetoothProfile from '../../android/bluetooth/BluetoothProfile';
export default class BluetoothA2dp implements BluetoothProfile {
    public static class: Class<BluetoothA2dp>;
    public static ACTION_CONNECTION_STATE_CHANGED: string;
    public static ACTION_PLAYING_STATE_CHANGED: string;
    public static STATE_PLAYING: number;
    public static STATE_NOT_PLAYING: number;
    public constructor();
    public finalize(): void;
    public getDevicesMatchingConnectionStates(param0: number[]): List<any>;
    public getConnectedDevices(): List<any>;
    public isA2dpPlaying(param0: BluetoothDevice): boolean;
    public getConnectionState(param0: BluetoothDevice): number;
}

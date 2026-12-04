import ServiceListener from '../../android/bluetooth/BluetoothProfile/ServiceListener';
import BluetoothDevice from '../../android/bluetooth/BluetoothDevice';
import List from '../../java/util/List';
import Class from '../../java/lang/Class';
export default interface BluetoothProfile {
    static EXTRA_PREVIOUS_STATE: string;
    static STATE_DISCONNECTED: number;
    static STATE_DISCONNECTING: number;
    static SAP: number;
    static GATT_SERVER: number;
    static A2DP: number;
    static HEARING_AID: number;
    static STATE_CONNECTED: number;
    static STATE_CONNECTING: number;
    static GATT: number;
    static EXTRA_STATE: string;
    static HID_DEVICE: number;
    static HEALTH: number;
    static HEADSET: number;
    static ServiceListener: typeof ServiceListener;
    getDevicesMatchingConnectionStates(param0: number[]): List<any>;
    getConnectedDevices(): List<any>;
    getConnectionState(param0: BluetoothDevice): number;
}

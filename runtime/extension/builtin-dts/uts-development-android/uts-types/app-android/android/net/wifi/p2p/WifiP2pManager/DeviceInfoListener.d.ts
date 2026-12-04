import WifiP2pDevice from '../../../../../android/net/wifi/p2p/WifiP2pDevice';
import Class from '../../../../../java/lang/Class';
export default interface DeviceInfoListener {
    onDeviceInfoAvailable(param0: WifiP2pDevice): void;
}

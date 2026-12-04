import Class from '../../../../../java/lang/Class';
import WifiP2pInfo from '../../../../../android/net/wifi/p2p/WifiP2pInfo';
export default interface ConnectionInfoListener {
    onConnectionInfoAvailable(param0: WifiP2pInfo): void;
}

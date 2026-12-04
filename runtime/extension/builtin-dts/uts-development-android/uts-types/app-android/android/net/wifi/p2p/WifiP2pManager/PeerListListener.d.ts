import Class from '../../../../../java/lang/Class';
import WifiP2pDeviceList from '../../../../../android/net/wifi/p2p/WifiP2pDeviceList';
export default interface PeerListListener {
    onPeersAvailable(param0: WifiP2pDeviceList): void;
}

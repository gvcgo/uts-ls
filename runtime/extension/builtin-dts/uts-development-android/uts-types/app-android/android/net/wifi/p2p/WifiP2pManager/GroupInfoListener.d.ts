import WifiP2pGroup from '../../../../../android/net/wifi/p2p/WifiP2pGroup';
import Class from '../../../../../java/lang/Class';
export default interface GroupInfoListener {
    onGroupInfoAvailable(param0: WifiP2pGroup): void;
}

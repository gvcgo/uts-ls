import List from '../../../../../java/util/List';
import WifiP2pDevice from '../../../../../android/net/wifi/p2p/WifiP2pDevice';
import Class from '../../../../../java/lang/Class';
export default interface UpnpServiceResponseListener {
    onUpnpServiceAvailable(param0: List<any>, param1: WifiP2pDevice): void;
}

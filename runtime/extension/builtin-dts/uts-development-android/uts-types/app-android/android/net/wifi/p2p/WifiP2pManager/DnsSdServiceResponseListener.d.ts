import WifiP2pDevice from '../../../../../android/net/wifi/p2p/WifiP2pDevice';
import Class from '../../../../../java/lang/Class';
export default interface DnsSdServiceResponseListener {
    onDnsSdServiceAvailable(param0: string, param1: string, param2: WifiP2pDevice): void;
}

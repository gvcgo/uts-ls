import WifiP2pDevice from '../../../../../android/net/wifi/p2p/WifiP2pDevice';
import Class from '../../../../../java/lang/Class';
export default interface ServiceResponseListener {
    onServiceAvailable(param0: number, param1: number[], param2: WifiP2pDevice): void;
}

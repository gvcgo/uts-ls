import WifiP2pDevice from '../../../../../android/net/wifi/p2p/WifiP2pDevice';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
export default interface DnsSdTxtRecordListener {
    onDnsSdTxtRecordAvailable(param0: string, param1: Map<any, any>, param2: WifiP2pDevice): void;
}

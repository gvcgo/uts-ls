import ScanResult from '../../../../../android/net/wifi/ScanResult';
import List from '../../../../../java/util/List';
import RangingRequest from '../../../../../android/net/wifi/rtt/RangingRequest';
import MacAddress from '../../../../../android/net/MacAddress';
import Class from '../../../../../java/lang/Class';
import PeerHandle from '../../../../../android/net/wifi/aware/PeerHandle';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public addAccessPoint(param0: ScanResult): Builder;
    public build(): RangingRequest;
    public addAccessPoints(param0: List<any>): Builder;
    public addNon80211mcCapableAccessPoint(param0: ScanResult): Builder;
    public addWifiAwarePeer(param0: PeerHandle): Builder;
    public addNon80211mcCapableAccessPoints(param0: List<any>): Builder;
    public setRttBurstSize(param0: number): Builder;
    public addWifiAwarePeer(param0: MacAddress): Builder;
}

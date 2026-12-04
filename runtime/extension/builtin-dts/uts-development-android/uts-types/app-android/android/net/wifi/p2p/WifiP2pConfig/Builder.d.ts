import WifiP2pConfig from '../../../../../android/net/wifi/p2p/WifiP2pConfig';
import MacAddress from '../../../../../android/net/MacAddress';
import Class from '../../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setGroupOperatingBand(param0: number): Builder;
    public setNetworkName(param0: string): Builder;
    public build(): WifiP2pConfig;
    public setPassphrase(param0: string): Builder;
    public enablePersistentMode(param0: boolean): Builder;
    public setDeviceAddress(param0: MacAddress): Builder;
    public setGroupOperatingFrequency(param0: number): Builder;
}

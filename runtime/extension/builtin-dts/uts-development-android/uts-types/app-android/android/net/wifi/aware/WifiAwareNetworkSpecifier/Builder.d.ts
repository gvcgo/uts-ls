import DiscoverySession from '../../../../../android/net/wifi/aware/DiscoverySession';
import WifiAwareNetworkSpecifier from '../../../../../android/net/wifi/aware/WifiAwareNetworkSpecifier';
import Class from '../../../../../java/lang/Class';
import PeerHandle from '../../../../../android/net/wifi/aware/PeerHandle';
import PublishDiscoverySession from '../../../../../android/net/wifi/aware/PublishDiscoverySession';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: DiscoverySession, param1: PeerHandle);
    public constructor(param0: PublishDiscoverySession);
    public setPort(param0: number): Builder;
    public setPmk(param0: number[]): Builder;
    public setPskPassphrase(param0: string): Builder;
    public build(): WifiAwareNetworkSpecifier;
    public setTransportProtocol(param0: number): Builder;
}

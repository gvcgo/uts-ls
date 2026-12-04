import DiscoverySessionCallback from '../../../../android/net/wifi/aware/DiscoverySessionCallback';
import PublishConfig from '../../../../android/net/wifi/aware/PublishConfig';
import AutoCloseable from '../../../../java/lang/AutoCloseable';
import Handler from '../../../../android/os/Handler';
import Class from '../../../../java/lang/Class';
import NetworkSpecifier from '../../../../android/net/NetworkSpecifier';
import SubscribeConfig from '../../../../android/net/wifi/aware/SubscribeConfig';
export default class WifiAwareSession implements AutoCloseable {
    public static class: Class<WifiAwareSession>;
    public constructor();
    protected finalize(): void;
    public subscribe(param0: SubscribeConfig, param1: DiscoverySessionCallback, param2: Handler): void;
    public createNetworkSpecifierPassphrase(param0: number, param1: number[], param2: string): NetworkSpecifier;
    public createNetworkSpecifierOpen(param0: number, param1: number[]): NetworkSpecifier;
    public close(): void;
    public publish(param0: PublishConfig, param1: DiscoverySessionCallback, param2: Handler): void;
}

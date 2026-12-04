import Class from '../../../../java/lang/Class';
import PeerHandle from '../../../../android/net/wifi/aware/PeerHandle';
import NetworkSpecifier from '../../../../android/net/NetworkSpecifier';
import AutoCloseable from '../../../../java/lang/AutoCloseable';
export default class DiscoverySession implements AutoCloseable {
    public static class: Class<DiscoverySession>;
    public constructor();
    public sendMessage(param0: PeerHandle, param1: number, param2: number[]): void;
    protected finalize(): void;
    public createNetworkSpecifierPassphrase(param0: PeerHandle, param1: string): NetworkSpecifier;
    public createNetworkSpecifierOpen(param0: PeerHandle): NetworkSpecifier;
    public close(): void;
}

import NsdServiceInfo from '../../../../android/net/nsd/NsdServiceInfo';
import Class from '../../../../java/lang/Class';
export default interface DiscoveryListener {
    onServiceLost(param0: NsdServiceInfo): void;
    onServiceFound(param0: NsdServiceInfo): void;
    onStopDiscoveryFailed(param0: string, param1: number): void;
    onDiscoveryStopped(param0: string): void;
    onDiscoveryStarted(param0: string): void;
    onStartDiscoveryFailed(param0: string, param1: number): void;
}

import Class from '../../../java/lang/Class';
import NetworkCapabilities from '../../../android/net/NetworkCapabilities';
import Network from '../../../android/net/Network';
import LinkProperties from '../../../android/net/LinkProperties';
export default class NetworkCallback {
    public static class: Class<NetworkCallback>;
    public static FLAG_INCLUDE_LOCATION_INFO: number;
    public constructor(param0: number);
    public constructor();
    public onLosing(param0: Network, param1: number): void;
    public onLost(param0: Network): void;
    public onCapabilitiesChanged(param0: Network, param1: NetworkCapabilities): void;
    public onLinkPropertiesChanged(param0: Network, param1: LinkProperties): void;
    public onUnavailable(): void;
    public onAvailable(param0: Network): void;
    public onBlockedStatusChanged(param0: Network, param1: boolean): void;
}

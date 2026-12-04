import ResolveListener from '../../../android/net/nsd/NsdManager/ResolveListener';
import NsdServiceInfo from '../../../android/net/nsd/NsdServiceInfo';
import DiscoveryListener from '../../../android/net/nsd/NsdManager/DiscoveryListener';
import Class from '../../../java/lang/Class';
import RegistrationListener from '../../../android/net/nsd/NsdManager/RegistrationListener';
export default class NsdManager {
    public static class: Class<NsdManager>;
    public static EXTRA_NSD_STATE: string;
    public static FAILURE_ALREADY_ACTIVE: number;
    public static ACTION_NSD_STATE_CHANGED: string;
    public static NSD_STATE_ENABLED: number;
    public static FAILURE_INTERNAL_ERROR: number;
    public static FAILURE_MAX_LIMIT: number;
    public static PROTOCOL_DNS_SD: number;
    public static NSD_STATE_DISABLED: number;
    static RegistrationListener: typeof RegistrationListener;
    static ResolveListener: typeof ResolveListener;
    static DiscoveryListener: typeof DiscoveryListener;
    public constructor();
    public registerService(param0: NsdServiceInfo, param1: number, param2: RegistrationListener): void;
    public unregisterService(param0: RegistrationListener): void;
    public resolveService(param0: NsdServiceInfo, param1: ResolveListener): void;
    public discoverServices(param0: string, param1: number, param2: DiscoveryListener): void;
    public stopServiceDiscovery(param0: DiscoveryListener): void;
}

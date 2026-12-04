import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import PlatformVpnProfile from '../../android/net/PlatformVpnProfile';
export default class VpnManager {
    public static class: Class<VpnManager>;
    public constructor();
    public stopProvisionedVpnProfile(): void;
    public provisionVpnProfile(param0: PlatformVpnProfile): Intent;
    public startProvisionedVpnProfile(): void;
    public deleteProvisionedVpnProfile(): void;
}

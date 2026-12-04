import Inet6Address from '../../../../../java/net/Inet6Address';
import TunnelModeChildConfigRequest from '../../../../../android/net/ipsec/ike/TunnelModeChildSessionParams/TunnelModeChildConfigRequest';
import Class from '../../../../../java/lang/Class';
export default interface ConfigRequestIpv6Address extends TunnelModeChildConfigRequest {
    getAddress(): Inet6Address;
    getPrefixLength(): number;
}

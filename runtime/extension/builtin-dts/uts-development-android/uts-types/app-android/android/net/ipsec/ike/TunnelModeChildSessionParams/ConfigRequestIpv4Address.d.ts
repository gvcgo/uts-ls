import TunnelModeChildConfigRequest from '../../../../../android/net/ipsec/ike/TunnelModeChildSessionParams/TunnelModeChildConfigRequest';
import Class from '../../../../../java/lang/Class';
import Inet4Address from '../../../../../java/net/Inet4Address';
export default interface ConfigRequestIpv4Address extends TunnelModeChildConfigRequest {
    getAddress(): Inet4Address;
}

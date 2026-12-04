import ConfigRequestIpv4DnsServer from '../../../../android/net/ipsec/ike/TunnelModeChildSessionParams/ConfigRequestIpv4DnsServer';
import ConfigRequestIpv4Address from '../../../../android/net/ipsec/ike/TunnelModeChildSessionParams/ConfigRequestIpv4Address';
import ConfigRequestIpv6Address from '../../../../android/net/ipsec/ike/TunnelModeChildSessionParams/ConfigRequestIpv6Address';
import List from '../../../../java/util/List';
import ConfigRequestIpv6DnsServer from '../../../../android/net/ipsec/ike/TunnelModeChildSessionParams/ConfigRequestIpv6DnsServer';
import TunnelModeChildConfigRequest from '../../../../android/net/ipsec/ike/TunnelModeChildSessionParams/TunnelModeChildConfigRequest';
import ConfigRequestIpv4Netmask from '../../../../android/net/ipsec/ike/TunnelModeChildSessionParams/ConfigRequestIpv4Netmask';
import ConfigRequestIpv4DhcpServer from '../../../../android/net/ipsec/ike/TunnelModeChildSessionParams/ConfigRequestIpv4DhcpServer';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import ChildSessionParams from '../../../../android/net/ipsec/ike/ChildSessionParams';
export default class TunnelModeChildSessionParams extends ChildSessionParams {
    public static class: Class<TunnelModeChildSessionParams>;
    static ConfigRequestIpv4DhcpServer: typeof ConfigRequestIpv4DhcpServer;
    static TunnelModeChildConfigRequest: typeof TunnelModeChildConfigRequest;
    static ConfigRequestIpv4Address: typeof ConfigRequestIpv4Address;
    static ConfigRequestIpv6Address: typeof ConfigRequestIpv6Address;
    static ConfigRequestIpv4Netmask: typeof ConfigRequestIpv4Netmask;
    static ConfigRequestIpv6DnsServer: typeof ConfigRequestIpv6DnsServer;
    static ConfigRequestIpv4DnsServer: typeof ConfigRequestIpv4DnsServer;
    public equals(param0: Object): boolean;
    public getConfigurationRequests(): List<any>;
    public hashCode(): number;
}

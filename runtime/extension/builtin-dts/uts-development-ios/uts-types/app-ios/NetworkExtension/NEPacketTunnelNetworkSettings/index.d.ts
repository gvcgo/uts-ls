import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The configuration for a packet tunnel provider’s virtual interface.
 */
export class NEPacketTunnelNetworkSettings extends NetworkExtension.NETunnelNetworkSettings{
    /**
     * The tunnel IP version 4 settings.
     */
    ipv4Settings: NetworkExtension.NEIPv4Settings
    /**
     * The tunnel IP version 6 settings.
     */
    ipv6Settings: NetworkExtension.NEIPv6Settings
    /**
     * The number of bytes added to each tunneled packet for storing tunneling protocol headers.
     */
    tunnelOverheadBytes: Foundation.NSNumber
    /**
     * An 
 object containing the Maximum Transmission Unit (MTU) size in bytes to assign to the TUN interface.
     */
    mtu: Foundation.NSNumber
    /**
     * @paramLabel tunnelRemoteAddress
     */
    constructor(tunnelRemoteAddress: Swift.String);
    constructor();
}
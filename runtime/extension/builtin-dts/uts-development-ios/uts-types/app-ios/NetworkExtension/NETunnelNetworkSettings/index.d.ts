import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The configuration for a tunnel provider’s virtual interface.
 */
export class NETunnelNetworkSettings extends ObjectiveC.NSObject{
    /**
     * Initialize a 
 object.
     * @paramLabel tunnelRemoteAddress
     */
    constructor(tunnelRemoteAddress: Swift.String);
    /**
     * The IP address of the tunnel server.
     */
    tunnelRemoteAddress: Swift.String
    /**
     * The tunnel DNS settings.
     */
    dnsSettings: NetworkExtension.NEDNSSettings
    /**
     * The tunnel HTTP proxy settings.
     */
    proxySettings: NetworkExtension.NEProxySettings
    /**
     * Initialize a 
 object.
     */
    constructor();
}
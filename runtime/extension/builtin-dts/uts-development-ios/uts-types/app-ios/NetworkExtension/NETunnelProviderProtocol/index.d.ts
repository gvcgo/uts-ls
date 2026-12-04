import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';

/**
 * Configuration parameters for a VPN tunnel.
 */
export class NETunnelProviderProtocol extends NetworkExtension.NEVPNProtocol{
    /**
     * A dictionary containing keys and values defined by the Tunnel Provider developer.
     */
    providerConfiguration: 
    /**
     * A string identifying the specific Tunnel Provider extension that should be used with this configuration.
     */
    providerBundleIdentifier: Swift.String
    constructor();
}
import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';

/**
 * Configuration parameters for a DNS proxy.
 */
export class NEDNSProxyProviderProtocol extends NetworkExtension.NEVPNProtocol{
    /**
     * A dictionary containing vendor-specific configuration parameters for a proxy provider.
     */
    providerConfiguration: 
    /**
     * A string containing the bundle identifier of the proxy provider to be used by this configuration.
     */
    providerBundleIdentifier: Swift.String
    constructor();
}
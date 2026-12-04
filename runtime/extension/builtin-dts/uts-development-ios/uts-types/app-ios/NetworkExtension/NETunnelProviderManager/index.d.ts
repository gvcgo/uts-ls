import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An object to create and manage the tunnel provider’s VPN configuration.
 */
export class NETunnelProviderManager extends NetworkExtension.NEVPNManager{
    /**
     * Read all of the VPN configurations created by the calling app that have previously been saved to the Network Extension preferences.
     * @paramLabel completionHandler
     */
    static loadAllFromPreferences(completionHandler: (param0: [NetworkExtension.NETunnelProviderManager[], Error])=> void): void;
    /**
     * Read all of the VPN configurations created by the calling app that have previously been saved to the Network Extension preferences.
     */
    static loadAllFromPreferences(): NetworkExtension.NETunnelProviderManager[];
    /**
     * Create a copy of the app rules currently set in the configuration.
     */
    copyAppRules(): NetworkExtension.NEAppRule[];
    /**
     * The method by which network traffic is routed to the tunnel.
     */
    routingMethod: NetworkExtension.NETunnelProviderRoutingMethod
    constructor();
}
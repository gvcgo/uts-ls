import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An object to create and manage the app proxy provider’s VPN configuration.
 */
export class NEAppProxyProviderManager extends NetworkExtension.NETunnelProviderManager{
    /**
     * Load all of the App Proxy configurations associated with the calling app that have previously been saved to the Network Extension preferences.
     * @paramLabel completionHandler
     */
    static loadAllFromPreferences(completionHandler: (param0: [NetworkExtension.NEAppProxyProviderManager[], Error])=> void): void;
    /**
     * Load all of the App Proxy configurations associated with the calling app that have previously been saved to the Network Extension preferences.
     */
    static loadAllFromPreferences(): NetworkExtension.NEAppProxyProviderManager[];
    constructor();
}
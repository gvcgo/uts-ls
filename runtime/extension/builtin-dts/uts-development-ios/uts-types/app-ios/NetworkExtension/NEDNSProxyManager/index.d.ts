import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An object to create and manage an DNS proxy provider’s configuration.
 */
export class NEDNSProxyManager extends ObjectiveC.NSObject{
    /**
     * Returns a singleton DNS proxy manager instance.
     */
    static shared(): NetworkExtension.NEDNSProxyManager;
    /**
     * Loads the current DNS proxy configuration from the caller's DNS proxy preferences.
     * @paramLabel completionHandler
     */
    loadFromPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Loads the current DNS proxy configuration from the caller's DNS proxy preferences.
     */
    loadFromPreferences(): void;
    /**
     * Removes the DNS proxy configuration from the caller's DNS proxy preferences.
     * @paramLabel completionHandler
     */
    removeFromPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes the DNS proxy configuration from the caller's DNS proxy preferences.
     */
    removeFromPreferences(): void;
    /**
     * Saves the DNS proxy configuration in the caller's DNS proxy preferences.
     * @paramLabel completionHandler
     */
    saveToPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Saves the DNS proxy configuration in the caller's DNS proxy preferences.
     */
    saveToPreferences(): void;
    /**
     * A description of the DNS proxy.
     */
    localizedDescription: Swift.String
    /**
     * The provider-specific portion of the DNS proxy configuration.
     */
    providerProtocol: NetworkExtension.NEDNSProxyProviderProtocol
    /**
     * The status of a DNS proxy.
     */
    isEnabled: Swift.Bool
    constructor();
}
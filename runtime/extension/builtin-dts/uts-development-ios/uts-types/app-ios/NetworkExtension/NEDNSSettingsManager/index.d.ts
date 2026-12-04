import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An object you use to create and manage a DNS settings configuration.
 */
export class NEDNSSettingsManager extends ObjectiveC.NSObject{
    /**
     * Access the single instance of a DNS settings manager.
     */
    static shared(): NetworkExtension.NEDNSSettingsManager;
    /**
     * Load your DNS settings configuration from the system networking preferences.
     * @paramLabel completionHandler
     */
    loadFromPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Load your DNS settings configuration from the system networking preferences.
     */
    loadFromPreferences(): void;
    /**
     * Remove your DNS settings configuration from the system networking preferences.
     * @paramLabel completionHandler
     */
    removeFromPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Remove your DNS settings configuration from the system networking preferences.
     */
    removeFromPreferences(): void;
    /**
     * Save your DNS settings configuration to the system networking preferences.
     * @paramLabel completionHandler
     */
    saveToPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Save your DNS settings configuration to the system networking preferences.
     */
    saveToPreferences(): void;
    /**
     * A string that contains the display name of the DNS settings configuration.
     */
    localizedDescription: Swift.String
    /**
     * An object that contains the configuration settings for a DNS server.
     */
    dnsSettings: NetworkExtension.NEDNSSettings
    /**
     * A list of ordered rules that defines the networks on which the DNS settings will apply.
     */
    onDemandRules: NetworkExtension.NEOnDemandRule[]
    /**
     * A Boolean you use to query the enabled state of the DNS settings configuration.
     */
    isEnabled: Swift.Bool
    constructor();
}
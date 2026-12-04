import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';

/**
 * An object that configures a push provider and manages its life cycle.
 */
export class NEAppPushManager extends ObjectiveC.NSObject{
    /**
     * An array of Wi-Fi SSID strings that the system matches for local push activation.
     */
    matchSSIDs: Swift.String[]
    matchPrivateLTENetworks: NetworkExtension.NEPrivateLTENetwork[]
    /**
     * A dictionary that contains vendor-specific key-value pairs, that you use to configure a provider.
     */
    providerConfiguration: 
    /**
     * A string that contains the bundle identifier of the push provider.
     */
    providerBundleIdentifier: Swift.String
    /**
     * A delegate that receives incoming call information from the provider.
     */
    delegate: NetworkExtension.NEAppPushDelegate
    /**
     * Loads all saved manager configurations asynchronously.
     * @paramLabel completionHandler
     */
    static loadAllFromPreferences(completionHandler: (param0: [NetworkExtension.NEAppPushManager[], Error])=> void): void;
    /**
     * Loads all saved manager configurations asynchronously.
     */
    static loadAllFromPreferences(): NetworkExtension.NEAppPushManager[];
    /**
     * Loads the manager’s saved configuration from the persistent store.
     * @paramLabel completionHandler
     */
    loadFromPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Loads the manager’s saved configuration from the persistent store.
     */
    loadFromPreferences(): void;
    /**
     * Removes the manager’s configuration from the persistent store.
     * @paramLabel completionHandler
     */
    removeFromPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes the manager’s configuration from the persistent store.
     */
    removeFromPreferences(): void;
    /**
     * Saves the manager’s configuration in the persistent store.
     * @paramLabel completionHandler
     */
    saveToPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Saves the manager’s configuration in the persistent store.
     */
    saveToPreferences(): void;
    /**
     * A string that contains the localized description of the app push manager.
     */
    localizedDescription: Swift.String
    /**
     * A property you use to toggle enabling the configuration.
     */
    isEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether a configuration is in use.
     */
    isActive: Swift.Bool
    constructor();
}
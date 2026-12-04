import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An object to create and manage a content filter’s configuration.
 */
export class NEFilterManager extends ObjectiveC.NSObject{
    /**
     * Access the single instance of 
.
     */
    static shared(): NetworkExtension.NEFilterManager;
    /**
     * Load the filter configuration from the Network Extension preferences.
     * @paramLabel completionHandler
     */
    loadFromPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Load the filter configuration from the Network Extension preferences.
     */
    loadFromPreferences(): void;
    /**
     * Remove the filter configuration from the Network Extension preferences.
     * @paramLabel completionHandler
     */
    removeFromPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Remove the filter configuration from the Network Extension preferences.
     */
    removeFromPreferences(): void;
    /**
     * Save the filter configuration in the Network Extension preferences.
     * @paramLabel completionHandler
     */
    saveToPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Save the filter configuration in the Network Extension preferences.
     */
    saveToPreferences(): void;
    /**
     * A string containing a description of the filter configuration.
     */
    localizedDescription: Swift.String
    /**
     * A 
 object containing the filter configuration settings.
     */
    providerConfiguration: NetworkExtension.NEFilterProviderConfiguration
    /**
     * A Boolean used to toggle the enabled state of the filter.
     */
    isEnabled: Swift.Bool
    constructor();
}
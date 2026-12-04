import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * A manager that applies and removes hotspot configurations of Wi-Fi networks.
 */
export class NEHotspotConfigurationManager extends ObjectiveC.NSObject{
    /**
     * Instantiates 
 as a singleton, so it can be shared.
     */
    static shared: NetworkExtension.NEHotspotConfigurationManager
    /**
     * Adds or updates a Wi-Fi network configuration after prompting the user for permission, and then attempts to join the network under certain conditions.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    apply(param1: NetworkExtension.NEHotspotConfiguration, completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds or updates a Wi-Fi network configuration after prompting the user for permission, and then attempts to join the network under certain conditions.
     * @paramLabel _
     */
    apply(param1: NetworkExtension.NEHotspotConfiguration): void;
    /**
     * Removes a Wi-Fi configuration, identified by an SSID, that your app previously added.
     * @paramLabel forSSID
     */
    removeConfiguration(forSSID: Swift.String): void;
    /**
     * Removes a Wi-Fi configuration, identified by an SSID, that your app previously added.
     * @paramLabel forHS20DomainName
     */
    removeConfiguration(forHS20DomainName: Swift.String): void;
    /**
     * Returns the SSIDs or the names of the Wi-Fi hotspot domains that your app has configured and invokes an optional completion handler.
     * @paramLabel completionHandler
     */
    getConfiguredSSIDs(completionHandler: (param0: (Swift.String[]))=> void): void;
    configuredSSIDs(): Swift.String[];
    constructor();
}
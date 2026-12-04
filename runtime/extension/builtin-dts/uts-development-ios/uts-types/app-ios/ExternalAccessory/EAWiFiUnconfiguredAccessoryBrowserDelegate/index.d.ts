import * as Swift from 'Swift';
import * as ExternalAccessory from 'ExternalAccessory';

/**
 * A protocol you use to manage the search and configuration processes for an unconfigured accessory browser. 
 */
export interface EAWiFiUnconfiguredAccessoryBrowserDelegate<EAWiFiUnconfiguredAccessoryBrowserDelegate> extends NSObjectProtocol{
    /**
     * Indicates that the browser removed an unconfigured accessory from the search results.
     * @paramLabel _
     * @paramLabel didUpdate
     */
    accessoryBrowser<EAWiFiUnconfiguredAccessoryBrowserDelegate>(param1: ExternalAccessory.EAWiFiUnconfiguredAccessoryBrowser, didUpdate: ExternalAccessory.EAWiFiUnconfiguredAccessoryBrowserState): void;
    /**
     * Indicates that the browser removed an unconfigured accessory from the search results.
     * @paramLabel _
     * @paramLabel didFindUnconfiguredAccessories
     */
    accessoryBrowser<EAWiFiUnconfiguredAccessoryBrowserDelegate>(param1: ExternalAccessory.EAWiFiUnconfiguredAccessoryBrowser, didFindUnconfiguredAccessories: Swift.Set<ExternalAccessory.EAWiFiUnconfiguredAccessory>): void;
    /**
     * Indicates that the browser removed an unconfigured accessory from the search results.
     * @paramLabel _
     * @paramLabel didRemoveUnconfiguredAccessories
     */
    accessoryBrowser<EAWiFiUnconfiguredAccessoryBrowserDelegate>(param1: ExternalAccessory.EAWiFiUnconfiguredAccessoryBrowser, didRemoveUnconfiguredAccessories: Swift.Set<ExternalAccessory.EAWiFiUnconfiguredAccessory>): void;
    /**
     * Indicates that the browser removed an unconfigured accessory from the search results.
     * @paramLabel _
     * @paramLabel didFinishConfiguringAccessory
     * @paramLabel with
     */
    accessoryBrowser<EAWiFiUnconfiguredAccessoryBrowserDelegate>(param1: ExternalAccessory.EAWiFiUnconfiguredAccessoryBrowser, didFinishConfiguringAccessory: ExternalAccessory.EAWiFiUnconfiguredAccessory, _with: ExternalAccessory.EAWiFiUnconfiguredAccessoryConfigurationStatus): void;
}
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * An object to create and manage a Personal VPN configuration.
 */
export class NEVPNManager extends ObjectiveC.NSObject{
    /**
     * Access the single instance of 
.
     */
    static shared(): NetworkExtension.NEVPNManager;
    /**
     * Load the VPN configuration from the Network Extension preferences.
     * @paramLabel completionHandler
     */
    loadFromPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Load the VPN configuration from the Network Extension preferences.
     */
    loadFromPreferences(): void;
    /**
     * Remove the VPN configuration from the Network Extension preferences.
     * @paramLabel completionHandler
     */
    removeFromPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Remove the VPN configuration from the Network Extension preferences.
     */
    removeFromPreferences(): void;
    /**
     * Save the VPN configuration in the Network Extension preferences.
     * @paramLabel completionHandler
     */
    saveToPreferences(completionHandler: (param0: (Error))=> void): void;
    /**
     * Save the VPN configuration in the Network Extension preferences.
     */
    saveToPreferences(): void;
    /**
     * An ordered list of Connect On Demand rules.
     */
    onDemandRules: NetworkExtension.NEOnDemandRule[]
    /**
     * A Boolean used to toggle the Connect On Demand capability.
     */
    isOnDemandEnabled: Swift.Bool
    /**
     * A string containing the display name of the VPN configuration.
     */
    localizedDescription: Swift.String
    /**
     * An 
 object containing the configuration settings of the VPN tunneling protocol.
     */
    protocol: NetworkExtension.NEVPNProtocol
    /**
     * An 
 object containing the configuration settings of the VPN tunneling protocol.
     */
    protocolConfiguration: NetworkExtension.NEVPNProtocol
    /**
     * An 
 object that is used to control the VPN tunnel specified by the VPN configuration.
     */
    connection: NetworkExtension.NEVPNConnection
    /**
     * A Boolean used to toggle the enabled state of the VPN configuration.
     */
    isEnabled: Swift.Bool
    constructor();
}
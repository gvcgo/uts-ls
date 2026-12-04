import * as ObjectiveC from 'ObjectiveC';
import * as ExternalAccessory from 'ExternalAccessory';
import * as Swift from 'Swift';

/**
 * An object that provides information about an unconfigured MFi Wireless Accessory Configuration accessory.
 */
export class EAWiFiUnconfiguredAccessory extends ObjectiveC.NSObject{
    /**
     * The name of the accessory.
     */
    name: Swift.String
    /**
     * The name of the accessory's manufacturer.
     */
    manufacturer: Swift.String
    /**
     * The model name of accessory.
     */
    model: Swift.String
    /**
     * The Wi-Fi SSID of the accessory.
     */
    ssid: Swift.String
    /**
     * The primary MAC address of the accessory.
     */
    macAddress: Swift.String
    /**
     * The properties the accessory supports.
     */
    properties: ExternalAccessory.EAWiFiUnconfiguredAccessoryProperties
    constructor();
}
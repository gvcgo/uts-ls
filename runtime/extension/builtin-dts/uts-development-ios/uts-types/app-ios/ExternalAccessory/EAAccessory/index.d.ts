import * as ObjectiveC from 'ObjectiveC';
import * as ExternalAccessory from 'ExternalAccessory';
import * as Swift from 'Swift';

/**
 * An object that contains information about a single, connected hardware accessory. 
 */
export class EAAccessory extends ObjectiveC.NSObject{
    /**
     * A Boolean value indicating whether the accessory is currently connected to the iOS-based device.
     */
    isConnected: Swift.Bool
    /**
     * The accessory’s unique ID for connecting to the iOS-based device.
     */
    connectionID: Swift.Int
    /**
     * The name of the accessory’s manufacturer.
     */
    manufacturer: Swift.String
    /**
     * The display name of the accessory.
     */
    name: Swift.String
    /**
     * The model information for the accessory.
     */
    modelNumber: Swift.String
    /**
     * The serial number of the accessory.
     */
    serialNumber: Swift.String
    /**
     * The current firmware version for the accessory.
     */
    firmwareRevision: Swift.String
    /**
     * The hardware version of the accessory.
     */
    hardwareRevision: Swift.String
    dockType: Swift.String
    /**
     * The communication protocols supported by the accessory.
     */
    protocolStrings: Swift.String[]
    /**
     * The object that acts as the delegate of the accessory.
     */
    delegate: ExternalAccessory.EAAccessoryDelegate
    constructor();
}
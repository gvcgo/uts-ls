import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HomeKit from 'HomeKit';

/**
 * A controllable feature of an accessory, like a light attached to a garage door opener.
 */
export class HMService extends ObjectiveC.NSObject{
    /**
     * The accessory that provides this service.
     */
    accessory: HomeKit.HMAccessory
    /**
     * The type of the service.
     */
    serviceType: Swift.String
    /**
     * The localized description of the service.
     */
    localizedDescription: Swift.String
    /**
     * The user specified name of the service.
     */
    name: Swift.String
    /**
     * The type of the service associated with an outlet or a switch.
     */
    associatedServiceType: Swift.String
    /**
     * An array of characteristics for the service.
     */
    characteristics: HomeKit.HMCharacteristic[]
    /**
     * A unique identifier for the service.
     */
    uniqueIdentifier: Foundation.UUID
    /**
     * A Boolean value that indicates whether this service supports user interaction.
     */
    isUserInteractive: Swift.Bool
    /**
     * A Boolean value that indicates whether this service is the primary service on the accessory.
     */
    isPrimaryService: Swift.Bool
    /**
     * An array of service objects that represents all the services to which the service links.
     */
    linkedServices: HomeKit.HMService[]
    /**
     * Updates the name of the service to the specified string.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateName(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the name of the service to the specified string.
     * @paramLabel _
     */
    updateName(param1: Swift.String): void;
    /**
     * Associates the service type of the plugged-in device with a switch or an outlet service.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateAssociatedServiceType(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Associates the service type of the plugged-in device with a switch or an outlet service.
     * @paramLabel _
     */
    updateAssociatedServiceType(param1: Swift.String): void;
    constructor();
}
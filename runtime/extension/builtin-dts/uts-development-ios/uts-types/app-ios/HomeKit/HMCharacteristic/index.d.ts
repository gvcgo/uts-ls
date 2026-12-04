import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';
import * as Swift from 'Swift';

/**
 * A specific characteristic of a service, like the brightness of a dimmable light or its color temperature.
 */
export class HMCharacteristic extends ObjectiveC.NSObject{
    /**
     * The type of the characteristic.
     */
    characteristicType: Swift.String
    /**
     * The localized description of the characteristic.
     */
    localizedDescription: Swift.String
    /**
     * The service that contains this characteristic.
     */
    service: HomeKit.HMService
    /**
     * An array of properties that describe the characteristic.
     */
    properties: Swift.String[]
    /**
     * Metadata about the units and other properties of the characteristic.
     */
    metadata: HomeKit.HMCharacteristicMetadata
    /**
     * The current value of the characteristic.
     */
    value: any
    /**
     * A Boolean indicating whether the characteristic has been set to send notifications.
     */
    isNotificationEnabled: Swift.Bool
    /**
     *  A unique identifier for the characteristic.
     */
    uniqueIdentifier: Foundation.UUID
    /**
     * Modifies the value of the characteristic.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    writeValue(param1: any, completionHandler: (param0: (Error))=> void): void;
    /**
     * Modifies the value of the characteristic.
     * @paramLabel _
     */
    writeValue(param1: any): void;
    /**
     * Reads the value for the characteristic.
     * @paramLabel completionHandler
     */
    readValue(completionHandler: (param0: (Error))=> void): void;
    /**
     * Reads the value for the characteristic.
     */
    readValue(): void;
    /**
     * Enables or disables notifications for changes in the value of the characteristic.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    enableNotification(param1: Swift.Bool, completionHandler: (param0: (Error))=> void): void;
    /**
     * Enables or disables notifications for changes in the value of the characteristic.
     * @paramLabel _
     */
    enableNotification(param1: Swift.Bool): void;
    /**
     * Sets or clears authorization data used when writing to the characteristic.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateAuthorizationData(param1: Foundation.Data, completionHandler: (param0: (Error))=> void): void;
    /**
     * Sets or clears authorization data used when writing to the characteristic.
     * @paramLabel _
     */
    updateAuthorizationData(param1: Foundation.Data): void;
    constructor();
}
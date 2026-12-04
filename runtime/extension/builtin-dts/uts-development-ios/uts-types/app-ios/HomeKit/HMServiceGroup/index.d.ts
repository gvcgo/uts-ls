import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';
import * as Swift from 'Swift';

/**
 * A collection of accessory services. 
 */
export class HMServiceGroup extends ObjectiveC.NSObject{
    /**
     * The name of the service group.
     */
    name: Swift.String
    /**
     * Array of the services in the service group.
     */
    services: HomeKit.HMService[]
    /**
     * The unique identifier for the service group.
     */
    uniqueIdentifier: Foundation.UUID
    /**
     * Updates the name of the service group.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateName(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the name of the service group.
     * @paramLabel _
     */
    updateName(param1: Swift.String): void;
    /**
     * Adds a new service to the service group.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    addService(param1: HomeKit.HMService, completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds a new service to the service group.
     * @paramLabel _
     */
    addService(param1: HomeKit.HMService): void;
    /**
     * Removes a service from the service group.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeService(param1: HomeKit.HMService, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes a service from the service group.
     * @paramLabel _
     */
    removeService(param1: HomeKit.HMService): void;
}
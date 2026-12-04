import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A home automation accessory, like a garage door opener or a thermostat. 
 */
export class HMAccessory extends ObjectiveC.NSObject{
    /**
     * The name of the accessory.
     */
    name: Swift.String
    /**
     * A unique identifier for the accessory.
     */
    identifier: Foundation.UUID
    /**
     * A unique identifier for the accessory.
     */
    uniqueIdentifier: Foundation.UUID
    /**
     * A delegate that receives updates on the state of the accessory.
     */
    delegate: HomeKit.HMAccessoryDelegate
    /**
     * A Boolean value indicating whether the accessory can be communicated with in the current network environment.
     */
    isReachable: Swift.Bool
    /**
     * A Boolean that indicates whether the accessory is accessed through a bridge.
     */
    isBridged: Swift.Bool
    /**
     * An array of identifiers for accessories available through a bridge.
     */
    identifiersForBridgedAccessories: Foundation.UUID[]
    /**
     * An array of unique identifiers, each of which represents an accessory vended by the bridge.
     */
    uniqueIdentifiersForBridgedAccessories: Foundation.UUID[]
    /**
     * The category to which the accessory belongs.
     */
    category: HomeKit.HMAccessoryCategory
    /**
     * The room containing the accessory.
     */
    room: HomeKit.HMRoom
    /**
     * An array of services provided by the accessory.
     */
    services: HomeKit.HMService[]
    /**
     * An array of profiles implemented by the accessory.
     */
    profiles: HomeKit.HMAccessoryProfile[]
    /**
     * A Boolean value indicating whether the accessory is blocked.
     */
    isBlocked: Swift.Bool
    /**
     * The model name of the accessory.
     */
    model: Swift.String
    /**
     * The manufacturer of the accessory.
     */
    manufacturer: Swift.String
    /**
     * The firmware version of the accessory.
     */
    firmwareVersion: Swift.String
    /**
     * A Boolean value that indicates whether the accessory supports the identify action.
     */
    supportsIdentify: Swift.Bool
    /**
     * Changes the name of the accessory.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateName(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Changes the name of the accessory.
     * @paramLabel _
     */
    updateName(param1: Swift.String): void;
    /**
     * Asks an accessory to identify itself.
     * @paramLabel completionHandler
     */
    identify(completionHandler: (param0: (Error))=> void): void;
    /**
     * Asks an accessory to identify itself.
     */
    identify(): void;
    constructor();
    /**
     * An array of camera profiles implemented by the accessory.
     */
    cameraProfiles: HomeKit.HMCameraProfile[]
    matterNodeID: Swift.UInt64
}
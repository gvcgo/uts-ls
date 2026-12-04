import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';
import * as Swift from 'Swift';

/**
 * A collection of rooms that users think of as a single area, like upstairs or downstairs.
 */
export class HMZone extends ObjectiveC.NSObject{
    /**
     * The name of the zone.
     */
    name: Swift.String
    /**
     * Array of rooms in the zone.
     */
    rooms: HomeKit.HMRoom[]
    /**
     * The unique identifier for a zone.
     */
    uniqueIdentifier: Foundation.UUID
    /**
     * Updates the name of the zone.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateName(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the name of the zone.
     * @paramLabel _
     */
    updateName(param1: Swift.String): void;
    /**
     * Adds a room to the zone.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    addRoom(param1: HomeKit.HMRoom, completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds a room to the zone.
     * @paramLabel _
     */
    addRoom(param1: HomeKit.HMRoom): void;
    /**
     * Removes a room from the zone.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeRoom(param1: HomeKit.HMRoom, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes a room from the zone.
     * @paramLabel _
     */
    removeRoom(param1: HomeKit.HMRoom): void;
}
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';
import * as Swift from 'Swift';

/**
 * The smallest subdivision of a home’s space. 
 */
export class HMRoom extends ObjectiveC.NSObject{
    /**
     * The name of the room.
     */
    name: Swift.String
    /**
     * The collection of accessories in the room.
     */
    accessories: HomeKit.HMAccessory[]
    /**
     * The unique identifier for a room.
     */
    uniqueIdentifier: Foundation.UUID
    /**
     * Updates the name of the room.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateName(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the name of the room.
     * @paramLabel _
     */
    updateName(param1: Swift.String): void;
}
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';

/**
 * An object that describes how to add and setup up new accessories.
 */
export class HMAccessorySetupRequest extends ObjectiveC.NSObject{
    /**
     * The payload to use for accessory setup.
     */
    payload: HomeKit.HMAccessorySetupPayload
    /**
     * The identifier corresponding to the home that the accessory should be added to when being set up.
     */
    homeUniqueIdentifier: Foundation.UUID
    /**
     * The identifier corresponding to the room that the framework suggests.
     */
    suggestedRoomUniqueIdentifier: Foundation.UUID
    /**
     * The name that the framework suggests when the user names the accessory being set up.
     */
    suggestedAccessoryName: Swift.String
    constructor();
}
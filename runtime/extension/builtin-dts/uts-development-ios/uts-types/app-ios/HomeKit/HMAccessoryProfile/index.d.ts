import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';
import * as Foundation from 'Foundation';

/**
 * A profile that certain accessories implement.
 */
export class HMAccessoryProfile extends ObjectiveC.NSObject{
    /**
     * A unique identifier for the profile.
     */
    uniqueIdentifier: Foundation.UUID
    /**
     * An array of services that represents this profile.
     */
    services: HomeKit.HMService[]
    /**
     * The accessory that implements this profile.
     */
    accessory: HomeKit.HMAccessory
}
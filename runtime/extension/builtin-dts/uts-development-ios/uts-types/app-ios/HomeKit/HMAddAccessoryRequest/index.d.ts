import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as HomeKit from 'HomeKit';

/**
 * A request to add an accessory to a particular home.
 */
export class HMAddAccessoryRequest extends ObjectiveC.NSObject{
    /**
     * The home to which to add the accessory.
     */
    home: HomeKit.HMHome
    /**
     * The name of the accessory to add.
     */
    accessoryName: Swift.String
    /**
     * The category of the accessory to add.
     */
    accessoryCategory: HomeKit.HMAccessoryCategory
    /**
     * An indication of whether the add operation requires a setup payload URL.
     */
    requiresSetupPayloadURL: Swift.Bool
    /**
     * An indication of whether the add operation requires an ownership token.
     */
    requiresOwnershipToken: Swift.Bool
    /**
     * Builds an accessory setup payload with the given setup payload URL and ownership token.
     * @paramLabel ownershipToken
     */
    makePayload(ownershipToken: HomeKit.HMAccessoryOwnershipToken): HomeKit.HMAccessorySetupPayload;
    /**
     * Builds an accessory setup payload with the given setup payload URL and ownership token.
     * @paramLabel url
     * @paramLabel ownershipToken
     */
    makePayload(url: Foundation.URL, ownershipToken: HomeKit.HMAccessoryOwnershipToken): HomeKit.HMAccessorySetupPayload;
    constructor();
}
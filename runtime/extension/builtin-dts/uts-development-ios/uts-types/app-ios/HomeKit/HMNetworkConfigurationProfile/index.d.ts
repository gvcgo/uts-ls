import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as HomeKit from 'HomeKit';

/**
 * A profile that provides information about network protection for an accessory.
 */
export class HMNetworkConfigurationProfile extends HomeKit.HMAccessoryProfile{
    /**
     * A delegate that HomeKit tells about changes in the state of network access.
     */
    delegate: HomeKit.HMNetworkConfigurationProfileDelegate
    /**
     * An indication of whether the accessory’s access to the network is restricted.
     */
    isNetworkAccessRestricted: Swift.Bool
}
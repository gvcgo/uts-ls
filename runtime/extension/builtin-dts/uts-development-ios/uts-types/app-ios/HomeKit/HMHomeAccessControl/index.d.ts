import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';
import * as Swift from 'Swift';

/**
 * The access privileges of a user associated with a home.
 */
export class HMHomeAccessControl extends HomeKit.HMAccessControl{
    /**
     * Specifies if the user has administrative privileges for the home.
     */
    isAdministrator: Swift.Bool
}
import * as Swift from 'Swift';
import * as HomeKit from 'HomeKit';

/**
 * The possible home-access states.
 */
export class HMHomeManagerAuthorizationStatus{
    /**
     * Creates an access status from a raw value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * The user has set the app’s level of access to home data.
     */
    static determined: HomeKit.HMHomeManagerAuthorizationStatus
    /**
     * The app doesn’t have access to home data.
     */
    static restricted: HomeKit.HMHomeManagerAuthorizationStatus
    /**
     * The app has access to home data.
     */
    static authorized: HomeKit.HMHomeManagerAuthorizationStatus
}
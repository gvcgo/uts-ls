import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as HomeKit from 'HomeKit';

/**
 * The manager for a collection of one or more of a user’s homes.
 */
export class HMHomeManager extends ObjectiveC.NSObject{
    /**
     * A delegate that receives updates on the collection of homes.
     */
    delegate: HomeKit.HMHomeManagerDelegate
    /**
     * The current state of the app’s access to home data.
     */
    authorizationStatus: HomeKit.HMHomeManagerAuthorizationStatus
    /**
     * The primary home managed by this home manager.
     */
    primaryHome: HomeKit.HMHome
    /**
     * An array of all homes managed by this home manager.
     */
    homes: HomeKit.HMHome[]
    /**
     * Updates the primary home of this home manager.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updatePrimaryHome(param1: HomeKit.HMHome, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the primary home of this home manager.
     * @paramLabel _
     */
    updatePrimaryHome(param1: HomeKit.HMHome): void;
    /**
     * Adds a new home to this home manager.
     * @paramLabel withName
     * @paramLabel completionHandler
     */
    addHome(withName: Swift.String, completionHandler: (param0: [HomeKit.HMHome, Error])=> void): void;
    /**
     * Adds a new home to this home manager.
     * @paramLabel named
     */
    addHome(named: Swift.String): HomeKit.HMHome;
    /**
     * Removes a home from this home manager.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeHome(param1: HomeKit.HMHome, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes a home from this home manager.
     * @paramLabel _
     */
    removeHome(param1: HomeKit.HMHome): void;
    constructor();
}
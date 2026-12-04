import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';

/**
 * An object that setups up new accessories.
 */
export class HMAccessorySetupManager extends ObjectiveC.NSObject{
    /**
     * Performs the process of setting up accessories with Apple Home.
     * @paramLabel using
     * @paramLabel completionHandler
     */
    performAccessorySetup(using: HomeKit.HMAccessorySetupRequest, completionHandler: (param0: [HomeKit.HMAccessorySetupResult, Error])=> void): void;
    /**
     * Performs the process of setting up accessories with Apple Home.
     * @paramLabel using
     */
    performAccessorySetup(using: HomeKit.HMAccessorySetupRequest): HomeKit.HMAccessorySetupResult;
    constructor();
}
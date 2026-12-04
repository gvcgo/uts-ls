import * as HomeKit from 'HomeKit';

/**
 * An interface the home manager uses to communicate changes to the state of the home network.
 */
export interface HMHomeManagerDelegate<HMHomeManagerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when the authorization status changes.
     * @paramLabel _
     * @paramLabel didUpdate
     */
    homeManager<HMHomeManagerDelegate>(param1: HomeKit.HMHomeManager, didUpdate: HomeKit.HMHomeManagerAuthorizationStatus): void;
    /**
     * Tells the delegate that the home manager updated its collection of homes.
     * @paramLabel _
     */
    homeManagerDidUpdateHomes<HMHomeManagerDelegate>(param1: HomeKit.HMHomeManager): void;
    /**
     * Tells the delegate that the home manager updated its primary home.
     * @paramLabel _
     */
    homeManagerDidUpdatePrimaryHome<HMHomeManagerDelegate>(param1: HomeKit.HMHomeManager): void;
    /**
     * Tells the delegate when the authorization status changes.
     * @paramLabel _
     * @paramLabel didAdd
     */
    homeManager<HMHomeManagerDelegate>(param1: HomeKit.HMHomeManager, didAdd: HomeKit.HMHome): void;
    /**
     * Tells the delegate when the authorization status changes.
     * @paramLabel _
     * @paramLabel didRemove
     */
    homeManager<HMHomeManagerDelegate>(param1: HomeKit.HMHomeManager, didRemove: HomeKit.HMHome): void;
    /**
     * Tells the delegate when the authorization status changes.
     * @paramLabel _
     * @paramLabel didReceiveAddAccessoryRequest
     */
    homeManager<HMHomeManagerDelegate>(param1: HomeKit.HMHomeManager, didReceiveAddAccessoryRequest: HomeKit.HMAddAccessoryRequest): void;
}
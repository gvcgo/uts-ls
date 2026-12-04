import * as HomeKit from 'HomeKit';

/**
 * An interface that communicates changes to a home’s configuration.
 */
export interface HMHomeDelegate<HMHomeDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that a home’s name changed.
     * @paramLabel _
     */
    homeDidUpdateName<HMHomeDelegate>(param1: HomeKit.HMHome): void;
    /**
     * Tells the delegate that the access control for the current user has changed.
     * @paramLabel forCurrentUser
     */
    homeDidUpdateAccessControl<HMHomeDelegate>(forCurrentUser: HomeKit.HMHome): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didAdd
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didAdd: HomeKit.HMAccessory): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didRemove
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didRemove: HomeKit.HMAccessory): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didAdd
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didAdd: HomeKit.HMUser): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didRemove
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didRemove: HomeKit.HMUser): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didUpdate
     * @paramLabel for
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didUpdate: HomeKit.HMRoom, _for: HomeKit.HMAccessory): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didAdd
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didAdd: HomeKit.HMRoom): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didRemove
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didRemove: HomeKit.HMRoom): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didUpdateNameFor
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didUpdateNameFor: HomeKit.HMRoom): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didAdd
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didAdd: HomeKit.HMZone): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didRemove
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didRemove: HomeKit.HMZone): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didUpdateNameFor
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didUpdateNameFor: HomeKit.HMZone): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didAdd
     * @paramLabel to
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didAdd: HomeKit.HMRoom, to: HomeKit.HMZone): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didRemove
     * @paramLabel from
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didRemove: HomeKit.HMRoom, from: HomeKit.HMZone): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didAdd
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didAdd: HomeKit.HMServiceGroup): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didRemove
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didRemove: HomeKit.HMServiceGroup): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didUpdateNameFor
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didUpdateNameFor: HomeKit.HMServiceGroup): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didAdd
     * @paramLabel to
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didAdd: HomeKit.HMService, to: HomeKit.HMServiceGroup): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didRemove
     * @paramLabel from
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didRemove: HomeKit.HMService, from: HomeKit.HMServiceGroup): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didAdd
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didAdd: HomeKit.HMActionSet): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didRemove
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didRemove: HomeKit.HMActionSet): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didUpdateNameFor
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didUpdateNameFor: HomeKit.HMActionSet): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didUpdateActionsFor
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didUpdateActionsFor: HomeKit.HMActionSet): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didAdd
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didAdd: HomeKit.HMTrigger): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didRemove
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didRemove: HomeKit.HMTrigger): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didUpdateNameFor
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didUpdateNameFor: HomeKit.HMTrigger): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didUpdate
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didUpdate: HomeKit.HMTrigger): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didUnblockAccessory
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didUnblockAccessory: HomeKit.HMAccessory): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didEncounterError
     * @paramLabel for
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didEncounterError: Error, _for: HomeKit.HMAccessory): void;
    /**
     * Tells the delegate that an accessory has been unblocked.
     * @paramLabel _
     * @paramLabel didUpdate
     */
    home<HMHomeDelegate>(param1: HomeKit.HMHome, didUpdate: HomeKit.HMHomeHubState): void;
    /**
     * Tells the delegate that the home’s supported features changed.
     * @paramLabel _
     */
    homeDidUpdateSupportedFeatures<HMHomeDelegate>(param1: HomeKit.HMHome): void;
}
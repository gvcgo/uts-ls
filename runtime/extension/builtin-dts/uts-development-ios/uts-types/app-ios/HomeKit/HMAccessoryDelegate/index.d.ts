import * as Swift from 'Swift';
import * as HomeKit from 'HomeKit';

/**
 * A set of methods that defines the communication method for state updates from accessories to their delegates.
 */
export interface HMAccessoryDelegate<HMAccessoryDelegate> extends NSObjectProtocol{
    /**
     * Informs the delegate when the name of the accessory is updated.
     * @paramLabel _
     */
    accessoryDidUpdateName<HMAccessoryDelegate>(param1: HomeKit.HMAccessory): void;
    /**
     * Informs the delegate when firmwareVersion has been changed for an accessory.
     * @paramLabel _
     * @paramLabel didUpdateNameFor
     */
    accessory<HMAccessoryDelegate>(param1: HomeKit.HMAccessory, didUpdateNameFor: HomeKit.HMService): void;
    /**
     * Informs the delegate when firmwareVersion has been changed for an accessory.
     * @paramLabel _
     * @paramLabel didUpdateAssociatedServiceTypeFor
     */
    accessory<HMAccessoryDelegate>(param1: HomeKit.HMAccessory, didUpdateAssociatedServiceTypeFor: HomeKit.HMService): void;
    /**
     * Informs the delegate when the services on the accessory have been updated.
     * @paramLabel _
     */
    accessoryDidUpdateServices<HMAccessoryDelegate>(param1: HomeKit.HMAccessory): void;
    /**
     * Informs the delegate when firmwareVersion has been changed for an accessory.
     * @paramLabel _
     * @paramLabel didAdd
     */
    accessory<HMAccessoryDelegate>(param1: HomeKit.HMAccessory, didAdd: HomeKit.HMAccessoryProfile): void;
    /**
     * Informs the delegate when firmwareVersion has been changed for an accessory.
     * @paramLabel _
     * @paramLabel didRemove
     */
    accessory<HMAccessoryDelegate>(param1: HomeKit.HMAccessory, didRemove: HomeKit.HMAccessoryProfile): void;
    /**
     * Informs the delegate when the reachability of the accessory changes.
     * @paramLabel _
     */
    accessoryDidUpdateReachability<HMAccessoryDelegate>(param1: HomeKit.HMAccessory): void;
    /**
     * Informs the delegate when firmwareVersion has been changed for an accessory.
     * @paramLabel _
     * @paramLabel service
     * @paramLabel didUpdateValueFor
     */
    accessory<HMAccessoryDelegate>(param1: HomeKit.HMAccessory, service: HomeKit.HMService, didUpdateValueFor: HomeKit.HMCharacteristic): void;
    /**
     * Informs the delegate when firmwareVersion has been changed for an accessory.
     * @paramLabel _
     * @paramLabel didUpdateFirmwareVersion
     */
    accessory<HMAccessoryDelegate>(param1: HomeKit.HMAccessory, didUpdateFirmwareVersion: Swift.String): void;
}
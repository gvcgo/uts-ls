import * as HomeKit from 'HomeKit';

/**
 * An interface used to notify an accessory browser delegate of new accessories.
 */
export interface HMAccessoryBrowserDelegate<HMAccessoryBrowserDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that a new accessory is no longer available in the browser.
     * @paramLabel _
     * @paramLabel didFindNewAccessory
     */
    accessoryBrowser<HMAccessoryBrowserDelegate>(param1: HomeKit.HMAccessoryBrowser, didFindNewAccessory: HomeKit.HMAccessory): void;
    /**
     * Tells the delegate that a new accessory is no longer available in the browser.
     * @paramLabel _
     * @paramLabel didRemoveNewAccessory
     */
    accessoryBrowser<HMAccessoryBrowserDelegate>(param1: HomeKit.HMAccessoryBrowser, didRemoveNewAccessory: HomeKit.HMAccessory): void;
}
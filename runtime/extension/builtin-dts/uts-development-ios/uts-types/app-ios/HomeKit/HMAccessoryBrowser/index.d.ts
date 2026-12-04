import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';

/**
 * A network browser you can use to discover new accessories in a home.
 */
export class HMAccessoryBrowser extends ObjectiveC.NSObject{
    /**
     * A delegate that receives updates on the discovered accessories.
     */
    delegate: HomeKit.HMAccessoryBrowserDelegate
    /**
     * An array of accessories discovered during a search.
     */
    discoveredAccessories: HomeKit.HMAccessory[]
    /**
     * Starts searching for accessories not yet associated with a home.
     */
    startSearchingForNewAccessories(): void;
    /**
     * Stops searching for new accessories.
     */
    stopSearchingForNewAccessories(): void;
    constructor();
}
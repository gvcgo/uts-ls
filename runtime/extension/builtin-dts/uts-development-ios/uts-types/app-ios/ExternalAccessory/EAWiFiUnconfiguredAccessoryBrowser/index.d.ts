import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as ExternalAccessory from 'ExternalAccessory';

/**
 * An object you use to scan for wireless accessories and configure them for use with the user's app. 
 */
export class EAWiFiUnconfiguredAccessoryBrowser extends ObjectiveC.NSObject{
    /**
     * The object that acts as the delegate of the browser and receives browser events.
     */
    delegate: ExternalAccessory.EAWiFiUnconfiguredAccessoryBrowserDelegate
    /**
     * The set of unconfigured accessories that have been discovered.
     */
    unconfiguredAccessories: Swift.Set<ExternalAccessory.EAWiFiUnconfiguredAccessory>
    /**
     * Creates a browser object that scans for unconfigured accessories.
     * @paramLabel delegate
     * @paramLabel queue
     */
    constructor(delegate: ExternalAccessory.EAWiFiUnconfiguredAccessoryBrowserDelegate, queue: Dispatch.DispatchQueue);
    /**
     * Starts the search for unconfigured accessories that match the specified predicate.
     * @paramLabel matching
     */
    startSearchingForUnconfiguredAccessories(matching: Foundation.NSPredicate): void;
    /**
     * Stops the search for unconfigured accessories.
     */
    stopSearchingForUnconfiguredAccessories(): void;
    /**
     * Creates a browser object that scans for unconfigured accessories.
     */
    constructor();
}
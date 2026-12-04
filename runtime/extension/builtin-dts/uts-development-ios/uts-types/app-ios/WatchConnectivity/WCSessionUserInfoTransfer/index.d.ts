import * as ObjectiveC from 'ObjectiveC';
import * as WatchConnectivity from 'WatchConnectivity';
import * as Swift from 'Swift';

/**
 * Information about in-progress data transfers.
 */
export class WCSessionUserInfoTransfer extends ObjectiveC.NSObject{
    /**
     * A Boolean indicating whether the data is related to the app’s complication.
     */
    isCurrentComplicationInfo: Swift.Bool
    /**
     * The data being transferred.
     */
    userInfo: 
    /**
     * A Boolean value indicating whether the data is still being transferred.
     */
    isTransferring: Swift.Bool
    /**
     * Cancels the data transfer.
     */
    cancel(): void;
    constructor();
}
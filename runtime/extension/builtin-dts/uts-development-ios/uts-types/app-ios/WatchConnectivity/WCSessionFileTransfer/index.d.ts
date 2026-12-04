import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as WatchConnectivity from 'WatchConnectivity';

/**
 * Information about in-progress file transfers. 
 */
export class WCSessionFileTransfer extends ObjectiveC.NSObject{
    /**
     * The file being transferred.
     */
    file: WatchConnectivity.WCSessionFile
    /**
     * An object that tracks the progress of the file transfer.
     */
    progress: Foundation.Progress
    /**
     * A Boolean value indicating whether the file is still being transferred. 
     */
    isTransferring: Swift.Bool
    /**
     * Cancels the file transfer.
     */
    cancel(): void;
    constructor();
}
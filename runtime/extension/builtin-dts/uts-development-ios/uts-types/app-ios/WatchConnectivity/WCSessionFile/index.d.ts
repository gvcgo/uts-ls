import * as ObjectiveC from 'ObjectiveC';
import * as WatchConnectivity from 'WatchConnectivity';
import * as Foundation from 'Foundation';

/**
 * Information about a file currently being transferred between an iOS app and WatchKit extension.  
 */
export class WCSessionFile extends ObjectiveC.NSObject{
    /**
     * The URL of the file that was received.
     */
    fileURL: Foundation.URL
    /**
     * A dictionary of additional information that was sent with the file.
     */
    metadata: 
    constructor();
}
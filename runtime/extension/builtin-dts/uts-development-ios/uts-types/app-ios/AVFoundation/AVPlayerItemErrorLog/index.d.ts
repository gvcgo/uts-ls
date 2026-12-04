import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The error log associated with a player item.
 */
export class AVPlayerItemErrorLog extends ObjectiveC.NSObject{
    /**
     * Returns a serialized representation of the error log in the Extended Log File Format.
     */
    extendedLogData(): Foundation.Data;
    /**
     * The string encoding of the extended log data.
     */
    extendedLogDataStringEncoding: Swift.UInt
    /**
     * A chronologically ordered array of player item error log event objects.
     */
    events: AVFoundation.AVPlayerItemErrorLogEvent[]
}
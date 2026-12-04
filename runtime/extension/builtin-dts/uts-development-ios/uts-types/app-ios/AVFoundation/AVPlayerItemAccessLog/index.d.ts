import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object used to retrieve the access log associated with a player item.
 */
export class AVPlayerItemAccessLog extends ObjectiveC.NSObject{
    /**
     * Returns a serialized representation of the access log in the Extended Log File Format.
     */
    extendedLogData(): Foundation.Data;
    /**
     * The string encoding of the extended log data.
     */
    extendedLogDataStringEncoding: Swift.UInt
    /**
     * A chronologically ordered array of player item access log events.
     */
    events: AVFoundation.AVPlayerItemAccessLogEvent[]
}
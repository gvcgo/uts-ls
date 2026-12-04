import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Key metrics about network playback for an associated movie player that is playing streamed content.
 */
export class MPMovieAccessLog extends ObjectiveC.NSObject{
    /**
     * A textual version of the web server access log for the associated movie player.
     */
    extendedLogData: Foundation.Data
    /**
     * The string encoding for the 
 property.
     */
    extendedLogDataStringEncoding: Swift.UInt
    /**
     * The events in the movie access log.
     */
    events: 
    constructor();
}
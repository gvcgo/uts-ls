import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * Data describing network resource playback failures for the associated movie player, including timestamps indicating when each failure occurred.
 */
export class MPMovieErrorLog extends ObjectiveC.NSObject{
    /**
     * A textual version of the web server error log.
     */
    extendedLogData: Foundation.Data
    /**
     * The string encoding for the 
 property.
     */
    extendedLogDataStringEncoding: Swift.UInt
    /**
     * The events in the movie error log.
     */
    events: 
    constructor();
}
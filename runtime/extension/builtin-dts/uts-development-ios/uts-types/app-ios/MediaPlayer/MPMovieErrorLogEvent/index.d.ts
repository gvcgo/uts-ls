import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A single piece of information for a movie error log.
 */
export class MPMovieErrorLogEvent extends ObjectiveC.NSObject{
    /**
     * The date and time when the error occurred.
     */
    date: Foundation.Date
    /**
     * The URI of the item being played when the error occurred.
     */
    uri: Swift.String
    /**
     * The IP address of the web server that was the source of the error.
     */
    serverAddress: Swift.String
    /**
     * A GUID (globally unique identifier) for the playback session.
     */
    playbackSessionID: Swift.String
    /**
     * A unique error code identifier.
     */
    errorStatusCode: Swift.Int
    /**
     * The network domain of the error.
     */
    errorDomain: Swift.String
    /**
     * A description of the error.
     */
    errorComment: Swift.String
    constructor();
}
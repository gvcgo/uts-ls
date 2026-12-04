import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A single item in a player item's error log.
 */
export class AVPlayerItemErrorLogEvent extends ObjectiveC.NSObject{
    /**
     * The date and time when the error occurred.
     */
    date: Foundation.Date
    /**
     * The URI of the playback item that had an error.
     */
    uri: Swift.String
    /**
     * The IP address of the server that was the source of the error.
     */
    serverAddress: Swift.String
    /**
     * A GUID that identifies the playback session that had an error.
     */
    playbackSessionID: Swift.String
    /**
     * A unique error code identifier.
     */
    errorStatusCode: Swift.Int
    /**
     * The domain of the error.
     */
    errorDomain: Swift.String
    /**
     * A description of the error encountered
     */
    errorComment: Swift.String
}
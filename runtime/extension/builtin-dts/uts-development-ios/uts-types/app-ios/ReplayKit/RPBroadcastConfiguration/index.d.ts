import * as ObjectiveC from 'ObjectiveC';
import * as ReplayKit from 'ReplayKit';
import * as Swift from 'Swift';

/**
 * An object used to configure the movie clips produced during a live broadcast.
 */
export class RPBroadcastConfiguration extends ObjectiveC.NSObject{
    /**
     * The duration of movie clips sent the to the movie clip handler extension.
     */
    clipDuration: Swift.Double
    /**
     * The compression properties for encoding movie clips that are to be overwritten.
     */
    videoCompressionProperties: 
    constructor();
}
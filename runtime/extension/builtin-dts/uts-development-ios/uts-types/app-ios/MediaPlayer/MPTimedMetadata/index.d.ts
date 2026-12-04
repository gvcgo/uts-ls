import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Swift from 'Swift';

/**
 * A 
 carries time-based information within HTTP streamed media.
 */
export class MPTimedMetadata extends ObjectiveC.NSObject{
    /**
     * A key that identifies a piece of timed metadata.
     */
    key: Swift.String
    /**
     * The namespace of the identifying key.
     */
    keyspace: Swift.String
    /**
     * The timed metadata.
     */
    value: Any
    /**
     * The timestamp of the metadata, in the timebase of the media stream.
     */
    timestamp: Swift.Double
    /**
     * A dictionary containing all the metadata in the object.
     */
    allMetadata: 
    constructor();
}
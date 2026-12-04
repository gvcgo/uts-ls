import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';

/**
 * The abstract superclass for media samples collected using synchronized capture.
 */
export class AVCaptureSynchronizedData extends ObjectiveC.NSObject{
    /**
     * The time at which this synchronized data was captured. 
     */
    timestamp: CoreMedia.CMTime
}
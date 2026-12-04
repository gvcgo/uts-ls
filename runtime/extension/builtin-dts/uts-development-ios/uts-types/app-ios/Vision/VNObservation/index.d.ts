import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The abstract superclass for analysis results.
 */
export class VNObservation extends ObjectiveC.NSObject{
    /**
     * A unique identifier assigned to the Vision observation.
     */
    uuid: Foundation.UUID
    /**
     * The level of confidence in the observation's accuracy, normalized to 
.
     */
    confidence: Swift.Float
    /**
     * The time range of the reported observation.
     */
    timeRange: CoreMedia.CMTimeRange
    constructor();
}
import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Vision from 'Vision';
import * as Swift from 'Swift';

/**
 * An object that represents a person that the request detects.
 */
export class VNHumanObservation extends Vision.VNDetectedObjectObservation{
    /**
     * A Boolean value that indicates whether the observation represents an upper-body or full-body rectangle.
     */
    upperBodyOnly: Swift.Bool
    /**
     * @paramLabel boundingBox
     */
    constructor(boundingBox: CoreFoundation.CGRect);
    /**
     * @paramLabel requestRevision
     * @paramLabel boundingBox
     */
    constructor(requestRevision: Swift.Int, boundingBox: CoreFoundation.CGRect);
    constructor();
}
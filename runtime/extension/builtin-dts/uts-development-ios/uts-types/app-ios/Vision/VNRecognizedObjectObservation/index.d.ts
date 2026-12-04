import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Vision from 'Vision';

/**
 * A detected object observation with an array of classification labels that classify the recognized object.
 */
export class VNRecognizedObjectObservation extends Vision.VNDetectedObjectObservation{
    /**
     * An array of observations that classify the recognized object.
     */
    labels: Vision.VNClassificationObservation[]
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
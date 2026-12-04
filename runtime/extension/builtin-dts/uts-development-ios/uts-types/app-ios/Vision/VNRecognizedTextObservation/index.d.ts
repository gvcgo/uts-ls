import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * A request that detects and recognizes regions of text in an image.
 */
export class VNRecognizedTextObservation extends Vision.VNRectangleObservation{
    /**
     * Requests the 
 top candidates for a recognized text string.
     * @paramLabel _
     */
    topCandidates(param1: Swift.Int): Vision.VNRecognizedText[];
    /**
     * @paramLabel requestRevision
     * @paramLabel topLeft
     * @paramLabel bottomLeft
     * @paramLabel bottomRight
     * @paramLabel topRight
     */
    constructor(requestRevision: Swift.Int, topLeft: CoreFoundation.CGPoint, bottomLeft: CoreFoundation.CGPoint, bottomRight: CoreFoundation.CGPoint, topRight: CoreFoundation.CGPoint);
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
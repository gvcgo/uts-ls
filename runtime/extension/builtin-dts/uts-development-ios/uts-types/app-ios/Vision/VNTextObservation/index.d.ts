import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * Information about regions of text that an image analysis request detects.
 */
export class VNTextObservation extends Vision.VNRectangleObservation{
    /**
     * An array of detected individual character bounding boxes.
     */
    characterBoxes: Vision.VNRectangleObservation[]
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
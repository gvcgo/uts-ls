import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * An object that represents the four vertices of a detected rectangle.
 */
export class VNRectangleObservation extends Vision.VNDetectedObjectObservation{
    /**
     * Creates a rectangle observation from its corner points.
     * @paramLabel requestRevision
     * @paramLabel topLeft
     * @paramLabel bottomLeft
     * @paramLabel bottomRight
     * @paramLabel topRight
     */
    constructor(requestRevision: Swift.Int, topLeft: CoreFoundation.CGPoint, bottomLeft: CoreFoundation.CGPoint, bottomRight: CoreFoundation.CGPoint, topRight: CoreFoundation.CGPoint);
    /**
     * The coordinates of the upper-left corner of the observation bounding box.
     */
    topLeft: CoreFoundation.CGPoint
    /**
     * The coordinates of the upper-right corner of the observation bounding box.
     */
    topRight: CoreFoundation.CGPoint
    /**
     * The coordinates of the lower-left corner of the observation bounding box.
     */
    bottomLeft: CoreFoundation.CGPoint
    /**
     * The coordinates of the lower-right corner of the observation bounding box.
     */
    bottomRight: CoreFoundation.CGPoint
    /**
     * Creates a rectangle observation from its corner points.
     * @paramLabel boundingBox
     */
    constructor(boundingBox: CoreFoundation.CGRect);
    /**
     * Creates a rectangle observation from its corner points.
     * @paramLabel requestRevision
     * @paramLabel boundingBox
     */
    constructor(requestRevision: Swift.Int, boundingBox: CoreFoundation.CGRect);
    /**
     * Creates a rectangle observation from its corner points.
     */
    constructor();
}
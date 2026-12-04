import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Vision from 'Vision';

/**
 * An observation that provides the position and extent of an image feature that an image analysis request detects.
 */
export class VNDetectedObjectObservation extends Vision.VNObservation{
    /**
     * Creates an observation with a revision number and bounding box.
     * @paramLabel boundingBox
     */
    constructor(boundingBox: CoreFoundation.CGRect);
    /**
     * Creates an observation with a revision number and bounding box.
     * @paramLabel requestRevision
     * @paramLabel boundingBox
     */
    constructor(requestRevision: Swift.Int, boundingBox: CoreFoundation.CGRect);
    /**
     * The bounding box of the object that the request detects.
     */
    boundingBox: CoreFoundation.CGRect
    /**
     * A resulting pixel buffer from a request to generate a segmentation mask for an image.
     */
    globalSegmentationMask: Vision.VNPixelBufferObservation
    /**
     * Creates an observation with a revision number and bounding box.
     */
    constructor();
}
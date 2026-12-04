import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as Swift from 'Swift';

/**
 * An image analysis request that finds projected rectangular regions in an image.
 */
export class VNDetectRectanglesRequest extends Vision.VNImageBasedRequest{
    /**
     * A 
 specifying the minimum aspect ratio of the rectangle to detect, defined as the shorter dimension over the longer dimension.
     */
    minimumAspectRatio: Swift.Float
    /**
     * A 
 specifying the maximum aspect ratio of the rectangle to detect, defined as the shorter dimension over the longer dimension.
     */
    maximumAspectRatio: Swift.Float
    /**
     * A float specifying the number of degrees a rectangle corner angle can deviate from 90°.
     */
    quadratureTolerance: Swift.Float
    /**
     * The minimum size of a rectangle to detect, as a proportion of the smallest dimension.
     */
    minimumSize: Swift.Float
    /**
     * A value specifying the minimum acceptable confidence level.
     */
    minimumConfidence: Swift.Float
    /**
     * An integer specifying the maximum number of rectangles Vision returns.
     */
    maximumObservations: Swift.Int
    /**
     * The results of the request to detect rectangles.
     */
    results: Vision.VNRectangleObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}
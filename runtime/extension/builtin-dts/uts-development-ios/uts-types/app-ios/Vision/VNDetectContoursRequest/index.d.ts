import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A request that detects the contours of the edges of an image.
 */
export class VNDetectContoursRequest extends Vision.VNImageBasedRequest{
    /**
     * The amount by which to adjust the image contrast.
     */
    contrastAdjustment: Swift.Float
    /**
     * The pixel value to use as a pivot for the contrast.
     */
    contrastPivot: Foundation.NSNumber
    /**
     * A Boolean value that indicates whether the request detects a dark object on a light background to aid in detection.
     */
    detectsDarkOnLight: Swift.Bool
    /**
     * A Boolean value that indicates whether the request detects a dark object on a light background.
     */
    detectDarkOnLight: Swift.Bool
    /**
     * The maximum image dimension to use for contour detection.
     */
    maximumImageDimension: Swift.Int
    /**
     * The results of the request to detect contours.
     */
    results: Vision.VNContoursObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}
import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Vision from 'Vision';

/**
 * 2D geometry information for a specific facial feature.
 */
export class VNFaceLandmarkRegion2D extends Vision.VNFaceLandmarkRegion{
    pointsClassification: Vision.VNPointsClassification
    /**
     * The array of normalized landmark points.
     */
    normalizedPoints: CoreFoundation.CGPoint[]
    /**
     * An array containing landmark points in the coordinate space of the specified image size.
     * @paramLabel imageSize
     */
    pointsInImage(imageSize: CoreFoundation.CGSize): CoreFoundation.CGPoint[];
    /**
     * Requests an array of precision estimates for each landmark point.
     */
    precisionEstimatesPerPoint: Swift.Float[]
}
import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * An observation that describes a detected trajectory.
 */
export class VNTrajectoryObservation extends Vision.VNObservation{
    /**
     * The centroid points of the detected contour along the trajectory.
     */
    detectedPoints: Vision.VNPoint[]
    /**
     * The centroids of the calculated trajectory from the detected points.
     */
    projectedPoints: Vision.VNPoint[]
    /**
     * The coefficients of the parabolic equation.
     */
    equationCoefficients: Swift.SIMD3<Swift.Float>
    /**
     * The moving average radius of the object the request is tracking.
     */
    movingAverageRadius: CoreGraphics.CGFloat
    constructor();
}
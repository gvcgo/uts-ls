import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as Vision from 'Vision';

/**
 * A request that detects the trajectories of shapes moving along a parabolic path.
 */
export class VNDetectTrajectoriesRequest extends Vision.VNStatefulRequest{
    /**
     * Creates a new request to detect trajectories.
     * @paramLabel frameAnalysisSpacing
     * @paramLabel trajectoryLength
     * @paramLabel completionHandler
     */
    constructor(frameAnalysisSpacing: CoreMedia.CMTime, trajectoryLength: Swift.Int, completionHandler: (param0: [Vision.VNRequest, Error])=> void);
    /**
     * The number of points to detect before calculating a trajectory.
     */
    trajectoryLength: Swift.Int
    /**
     * The minimum radius of the bounding circle of the object to track.
     */
    objectMinimumNormalizedRadius: Swift.Float
    /**
     * The minimum radius of the tracked shape’s bounding circle.
     */
    minimumObjectSize: Swift.Float
    /**
     * The maximum radius of the bounding circle of the object to track.
     */
    objectMaximumNormalizedRadius: Swift.Float
    /**
     * The maximum radius of the tracked shape’s bounding circle.
     */
    maximumObjectSize: Swift.Float
    /**
     * The requested target frame time for processing trajectory detection.
     */
    targetFrameTime: CoreMedia.CMTime
    /**
     * The array of detected trajectory observations.
     */
    results: Vision.VNTrajectoryObservation[]
}
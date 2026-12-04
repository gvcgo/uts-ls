import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * A request that detects a human hand pose.
 */
export class VNDetectHumanHandPoseRequest extends Vision.VNImageBasedRequest{
    /**
     * Retrieves the supported joint names for a revision.
     * @paramLabel forRevision
     */
    static supportedJointNames(forRevision: Swift.Int): Vision.VNHumanHandPoseObservation.JointName[];
    /**
     * Retrieves the supported joint group names for a revision.
     * @paramLabel forRevision
     */
    static supportedJointsGroupNames(forRevision: Swift.Int): Vision.VNHumanHandPoseObservation.JointsGroupName[];
    /**
     * The maximum number of hands to detect in an image.
     */
    maximumHandCount: Swift.Int
    /**
     * The observed hand poses.
     */
    results: Vision.VNHumanHandPoseObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}
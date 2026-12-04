import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Vision from 'Vision';

/**
 * A request that detects a human body pose.
 */
export class VNDetectHumanBodyPoseRequest extends Vision.VNImageBasedRequest{
    /**
     * Retrieves the supported joint names for a revision.
     * @paramLabel forRevision
     */
    static supportedJointNames(forRevision: Swift.Int): Vision.VNHumanBodyPoseObservation.JointName[];
    /**
     * Retrieves the supported joint group names for a revision.
     * @paramLabel forRevision
     */
    static supportedJointsGroupNames(forRevision: Swift.Int): Vision.VNHumanBodyPoseObservation.JointsGroupName[];
    /**
     * The observed body poses.
     */
    results: Vision.VNHumanBodyPoseObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}
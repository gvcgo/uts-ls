export * from "./JointsGroupName"
export * from "./JointName"

import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * An observation that provides the hand points the analysis recognized.
 */
export class VNHumanHandPoseObservation extends Vision.VNRecognizedPointsObservation{
    /**
     * The names of the available joints in the observation.
     */
    availableJointNames: Vision.VNHumanHandPoseObservation.JointName[]
    /**
     * The joint group names available in the observation.
     */
    availableJointsGroupNames: Vision.VNHumanHandPoseObservation.JointsGroupName[]
    /**
     * Retrieves the recognized point for a joint name.
     * @paramLabel _
     */
    recognizedPoint(param1: Vision.VNHumanHandPoseObservation.JointName): Vision.VNRecognizedPoint;
    /**
     * Retrieves the recognized points associated with the joint group name.
     * @paramLabel _
     */
    recognizedPoints(param1: Vision.VNHumanHandPoseObservation.JointsGroupName): ;
    /**
     * The chirality, or handedness, of a pose.
     */
    chirality: Vision.VNChirality
}
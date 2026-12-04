export * from "./JointsGroupName"
export * from "./JointName"

import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * An observation that provides the body points the analysis recognized.
 */
export class VNHumanBodyPoseObservation extends Vision.VNRecognizedPointsObservation{
    /**
     * The names of the available joints in the observation.
     */
    availableJointNames: Vision.VNHumanBodyPoseObservation.JointName[]
    /**
     * The available joint group names in the observation.
     */
    availableJointsGroupNames: Vision.VNHumanBodyPoseObservation.JointsGroupName[]
    /**
     * Retrieves the recognized point for a joint name.
     * @paramLabel _
     */
    recognizedPoint(param1: Vision.VNHumanBodyPoseObservation.JointName): Vision.VNRecognizedPoint;
    /**
     * Retrieves the recognized points associated with the joint group name.
     * @paramLabel _
     */
    recognizedPoints(param1: Vision.VNHumanBodyPoseObservation.JointsGroupName): ;
}
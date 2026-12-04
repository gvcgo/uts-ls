import * as Vision from 'Vision';

export namespace VNHumanBodyPoseObservation{
    /**
     * The supported joint group names for the body pose.
     */
    export class JointsGroupName{
        /**
         * Creates a joint group name with a recognized point group key.
         * @paramLabel rawValue
         */
        constructor(rawValue: Vision.VNRecognizedPointGroupKey);
        rawValue: Vision.VNRecognizedPointGroupKey
        /**
         * The face.
         */
        static face: Vision.VNHumanBodyPoseObservation.JointsGroupName
        /**
         * The torso.
         */
        static torso: Vision.VNHumanBodyPoseObservation.JointsGroupName
        /**
         * The left arm.
         */
        static leftArm: Vision.VNHumanBodyPoseObservation.JointsGroupName
        /**
         * The right arm.
         */
        static rightArm: Vision.VNHumanBodyPoseObservation.JointsGroupName
        /**
         * The left leg.
         */
        static leftLeg: Vision.VNHumanBodyPoseObservation.JointsGroupName
        /**
         * The right leg.
         */
        static rightLeg: Vision.VNHumanBodyPoseObservation.JointsGroupName
        /**
         * All body point groups.
         */
        static all: Vision.VNHumanBodyPoseObservation.JointsGroupName
    }
}
import * as Vision from 'Vision';

export namespace VNHumanHandPoseObservation{
    /**
     * The supported joint group names for the hand pose.
     */
    export class JointsGroupName{
        /**
         * Creates a joint group name with a recognized point group key.
         * @paramLabel rawValue
         */
        constructor(rawValue: Vision.VNRecognizedPointGroupKey);
        rawValue: Vision.VNRecognizedPointGroupKey
        /**
         * The thumb.
         */
        static thumb: Vision.VNHumanHandPoseObservation.JointsGroupName
        /**
         * The index finger.
         */
        static indexFinger: Vision.VNHumanHandPoseObservation.JointsGroupName
        /**
         * The middle finger.
         */
        static middleFinger: Vision.VNHumanHandPoseObservation.JointsGroupName
        /**
         * The ring finger.
         */
        static ringFinger: Vision.VNHumanHandPoseObservation.JointsGroupName
        /**
         * The little finger.
         */
        static littleFinger: Vision.VNHumanHandPoseObservation.JointsGroupName
        /**
         * All hand group names.
         */
        static all: Vision.VNHumanHandPoseObservation.JointsGroupName
    }
}
import * as Vision from 'Vision';

export namespace VNHumanHandPoseObservation{
    /**
     * The supported joint names for the hand pose.
     */
    export class JointName{
        /**
         * Creates a joint name with a recognized point key.
         * @paramLabel rawValue
         */
        constructor(rawValue: Vision.VNRecognizedPointKey);
        rawValue: Vision.VNRecognizedPointKey
        /**
         * The wrist.
         */
        static wrist: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The thumb’s carpometacarpal (CMC) joint.
         */
        static thumbCMC: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The thumb’s metacarpophalangeal (MP) joint.
         */
        static thumbMP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The thumb’s interphalangeal (IP) joint.
         */
        static thumbIP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The tip of the thumb.
         */
        static thumbTip: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The index finger’s metacarpophalangeal (MCP) joint.
         */
        static indexMCP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The index finger’s proximal interphalangeal (PIP) joint.
         */
        static indexPIP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The index finger’s distal interphalangeal (DIP) joint.
         */
        static indexDIP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The tip of the index finger.
         */
        static indexTip: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The middle finger’s metacarpophalangeal (MCP) joint.
         */
        static middleMCP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The middle finger’s proximal interphalangeal (PIP) joint.
         */
        static middlePIP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The middle finger’s distal interphalangeal (DIP) joint.
         */
        static middleDIP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The tip of the middle finger.
         */
        static middleTip: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The ring finger’s metacarpophalangeal (MCP) joint.
         */
        static ringMCP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The ring finger’s proximal interphalangeal (PIP) joint.
         */
        static ringPIP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The ring finger’s distal interphalangeal (DIP) joint.
         */
        static ringDIP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The tip of the ring finger.
         */
        static ringTip: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The little finger’s metacarpophalangeal (MCP) joint.
         */
        static littleMCP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The little finger’s proximal interphalangeal (PIP) joint.
         */
        static littlePIP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The little finger’s distal interphalangeal (DIP) joint.
         */
        static littleDIP: Vision.VNHumanHandPoseObservation.JointName
        /**
         * The tip of the little finger.
         */
        static littleTip: Vision.VNHumanHandPoseObservation.JointName
    }
}
import * as Vision from 'Vision';

export namespace VNHumanBodyPoseObservation{
    /**
     * The supported joint names for the body pose.
     */
    export class JointName{
        /**
         * Creates a joint name with a recognized point key.
         * @paramLabel rawValue
         */
        constructor(rawValue: Vision.VNRecognizedPointKey);
        rawValue: Vision.VNRecognizedPointKey
        /**
         * The nose.
         */
        static nose: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The left eye.
         */
        static leftEye: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The right eye.
         */
        static rightEye: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The left ear.
         */
        static leftEar: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The right ear.
         */
        static rightEar: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The left shoulder.
         */
        static leftShoulder: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The right shoulder.
         */
        static rightShoulder: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The neck.
         */
        static neck: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The left elbow.
         */
        static leftElbow: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The right elbow.
         */
        static rightElbow: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The left wrist.
         */
        static leftWrist: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The right wrist.
         */
        static rightWrist: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The left hip.
         */
        static leftHip: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The right hip.
         */
        static rightHip: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The root (waist).
         */
        static root: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The left knee.
         */
        static leftKnee: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The right knee.
         */
        static rightKnee: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The left ankle.
         */
        static leftAnkle: Vision.VNHumanBodyPoseObservation.JointName
        /**
         * The right ankle.
         */
        static rightAnkle: Vision.VNHumanBodyPoseObservation.JointName
    }
}
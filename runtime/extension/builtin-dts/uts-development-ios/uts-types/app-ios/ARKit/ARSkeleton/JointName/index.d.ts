import * as Vision from 'Vision';
import * as Swift from 'Swift';
import * as ARKit from 'ARKit';

export namespace ARSkeleton{
    /**
     * A name identifier for a joint.
     */
    export class JointName{
        /**
         * Returns a joint name that corresponds to a key point defined in a human body pose.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * Returns a joint name that corresponds to a key point defined in a human body pose.
         * @paramLabel _
         */
        constructor(param1: Vision.VNRecognizedPointKey);
        /**
         * A skeletal joint that's the root of all other joints.
         */
        static root: ARKit.ARSkeleton.JointName
        /**
         * A skeletal joint that ARKit tracks representing the head. 
         */
        static head: ARKit.ARSkeleton.JointName
        /**
         * A skeletal joint that ARKit tracks representing the left hand.
         */
        static leftHand: ARKit.ARSkeleton.JointName
        /**
         * A skeletal joint that ARKit tracks representing the right hand.
         */
        static rightHand: ARKit.ARSkeleton.JointName
        /**
         * A skeletal joint that ARKit tracks representing the left foot.
         */
        static leftFoot: ARKit.ARSkeleton.JointName
        /**
         * A skeletal joint that ARKit tracks representing the right foot.
         */
        static rightFoot: ARKit.ARSkeleton.JointName
        /**
         * A skeletal joint that ARKit tracks representing the left shoulder.
         */
        static leftShoulder: ARKit.ARSkeleton.JointName
        /**
         * A skeletal joint that ARKit tracks representing the right shoulder.
         */
        static rightShoulder: ARKit.ARSkeleton.JointName
    }
}
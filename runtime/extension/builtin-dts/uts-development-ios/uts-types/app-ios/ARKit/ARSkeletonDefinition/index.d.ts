import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ARKit from 'ARKit';

/**
 * The hierarchy of joints and their names. 
 */
export class ARSkeletonDefinition extends ObjectiveC.NSObject{
    /**
     * The default skeleton definition for bodies defined in 3D.
     */
    static defaultBody3D: ARKit.ARSkeletonDefinition
    /**
     * The default skeleton definition for bodies defined in 2D.
     */
    static defaultBody2D: ARKit.ARSkeletonDefinition
    /**
     * The skeleton's total number of joints.
     */
    jointCount: Swift.Int
    /**
     * A collection of unique joint names.
     */
    jointNames: Swift.String[]
    /**
     * The 3D skeleton in neutral pose.
     */
    neutralBodySkeleton3D: ARKit.ARSkeleton3D
    /**
     * The parent index for each joint.
     */
    parentIndices: Swift.Int[]
    /**
     * Returns the index for a given joint identifier.
     * @paramLabel for
     */
    index(_for: ARKit.ARSkeleton.JointName): Swift.Int;
}
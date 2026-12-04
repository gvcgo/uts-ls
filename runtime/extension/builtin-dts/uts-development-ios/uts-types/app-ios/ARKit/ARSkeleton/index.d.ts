export * from "./JointName"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as ARKit from 'ARKit';

/**
 * The interface for the skeleton of a tracked body.
 */
export class ARSkeleton extends ObjectiveC.NSObject{
    /**
     * The particular configuration of joints that define a body's current state.  
     */
    definition: ARKit.ARSkeletonDefinition
    /**
     * Tells you whether ARKit tracks a joint at a particular index. 
     * @paramLabel _
     */
    isJointTracked(param1: Swift.Int): Swift.Bool;
}
import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * The abstract superclass for objects that automatically adjust the position, rotation, or scale of a node based on specified rules.
 */
export class SCNConstraint extends ObjectiveC.NSObject{
    isEnabled: Swift.Bool
    /**
     * The influence of the constraint on the node’s transformation.
     */
    influenceFactor: CoreGraphics.CGFloat
    isIncremental: Swift.Bool
    constructor();
}
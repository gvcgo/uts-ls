import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export class SCNAvoidOccluderConstraint extends SceneKit.SCNConstraint{
    /**
     * @paramLabel target
     */
    constructor(target: SceneKit.SCNNode);
    delegate: SceneKit.SCNAvoidOccluderConstraintDelegate
    target: SceneKit.SCNNode
    occluderCategoryBitMask: Swift.Int
    bias: CoreGraphics.CGFloat
    constructor();
}
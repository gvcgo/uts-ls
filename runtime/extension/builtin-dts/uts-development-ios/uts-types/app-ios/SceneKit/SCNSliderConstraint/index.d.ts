import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

export class SCNSliderConstraint extends SceneKit.SCNConstraint{
    collisionCategoryBitMask: Swift.Int
    radius: CoreGraphics.CGFloat
    offset: SceneKit.SCNVector3
    constructor();
}
import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';
import * as CoreGraphics from 'CoreGraphics';

export class SCNAccelerationConstraint extends SceneKit.SCNConstraint{
    maximumLinearAcceleration: CoreGraphics.CGFloat
    maximumLinearVelocity: CoreGraphics.CGFloat
    decelerationDistance: CoreGraphics.CGFloat
    damping: CoreGraphics.CGFloat
    constructor();
}
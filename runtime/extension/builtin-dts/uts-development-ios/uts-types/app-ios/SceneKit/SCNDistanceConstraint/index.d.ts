import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

export class SCNDistanceConstraint extends SceneKit.SCNConstraint{
    /**
     * @paramLabel target
     */
    constructor(target: SceneKit.SCNNode);
    target: SceneKit.SCNNode
    minimumDistance: CoreGraphics.CGFloat
    maximumDistance: CoreGraphics.CGFloat
    constructor();
}
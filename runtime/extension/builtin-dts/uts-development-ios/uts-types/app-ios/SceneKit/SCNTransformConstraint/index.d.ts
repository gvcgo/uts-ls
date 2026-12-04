import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * A constraint that runs a specified closure to compute a new transform (position, rotation, and scale) for each node that the constraint affects.
 */
export class SCNTransformConstraint extends SceneKit.SCNConstraint{
    /**
     * Creates a new transform constraint.
     * @paramLabel inWorldSpace
     * @paramLabel with
     */
    constructor(inWorldSpace: Swift.Bool, _with: (param0: [SceneKit.SCNNode, SceneKit.SCNMatrix4])=> SceneKit.SCNMatrix4);
    /**
     * @paramLabel inWorldSpace
     * @paramLabel with
     */
    static positionConstraint(inWorldSpace: Swift.Bool, _with: (param0: [SceneKit.SCNNode, SceneKit.SCNVector3])=> SceneKit.SCNVector3): SCNTransformConstraint;
    /**
     * @paramLabel inWorldSpace
     * @paramLabel with
     */
    static orientationConstraint(inWorldSpace: Swift.Bool, _with: (param0: [SceneKit.SCNNode, SceneKit.SCNVector4])=> SceneKit.SCNVector4): SCNTransformConstraint;
    /**
     * Creates a new transform constraint.
     */
    constructor();
}